-- =====================================================================
-- مبتدأ: المكاتب الشريكة (مقدمو الخدمة) + ترخيص ريادة الأعمال
-- العميل يبقى عميل إتقان: المكتب يرى فقط ما يلزم لتنفيذ الطلب المسند إليه،
-- ولا يرى بريد العميل أو جواله أو أسعار إتقان أو أي عميل آخر.
-- =====================================================================

-- 1) أعمدة جديدة
alter table public.clients add column if not exists license_type text
  check (license_type in ('regular','entrepreneur'));

alter table public.service_requests
  add column if not exists license_type text not null default 'regular' check (license_type in ('regular','entrepreneur')),
  add column if not exists entrepreneur_data jsonb,
  add column if not exists assigned_provider_id uuid references public.service_providers(id) on delete set null,
  add column if not exists assigned_at timestamptz;

alter table public.service_providers
  add column if not exists is_active boolean not null default false,
  add column if not exists service_types text[] not null default '{}';

-- إتقان نفسها تبقى مفعّلة (تُصدر العروض)
update public.service_providers set is_active = true where is_itqan is true;

-- 2) الدعوات
create table if not exists public.provider_invites (
  id uuid primary key default gen_random_uuid(),
  token text not null unique default encode(extensions.gen_random_bytes(18), 'hex'),
  email text not null,
  company_name text not null,
  service_types text[] not null default '{entrepreneur}',
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  used_at timestamptz,
  used_by uuid
);
alter table public.provider_invites enable row level security;
drop policy if exists admin_all on public.provider_invites;
create policy admin_all on public.provider_invites for all using (private.is_admin()) with check (private.is_admin());

-- 3) اتفاقية المكتب الإلكترونية
create table if not exists public.provider_agreements (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.service_providers(id) on delete cascade,
  version int not null,
  signer_name text not null,
  signed_at timestamptz not null default now(),
  agreement_hash text not null,
  agreement_snapshot text not null,
  unique (provider_id, version)
);
alter table public.provider_agreements enable row level security;
drop policy if exists admin_all on public.provider_agreements;
drop policy if exists provider_select on public.provider_agreements;
create policy admin_all on public.provider_agreements for all using (private.is_admin()) with check (private.is_admin());
create policy provider_select on public.provider_agreements for select using (provider_id::text = auth.uid()::text);

-- 4) مستحقات المكاتب
create table if not exists public.provider_dues (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.service_providers(id) on delete cascade,
  request_id uuid references public.service_requests(id) on delete set null,
  amount numeric(12,2) not null check (amount > 0),
  description text,
  status text not null default 'due' check (status in ('due','paid')),
  paid_at timestamptz,
  paid_ref text,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);
alter table public.provider_dues enable row level security;
drop policy if exists admin_all on public.provider_dues;
drop policy if exists provider_select on public.provider_dues;
create policy admin_all on public.provider_dues for all using (private.is_admin()) with check (private.is_admin());
create policy provider_select on public.provider_dues for select using (provider_id::text = auth.uid()::text);

-- 5) نص الاتفاقية (قابل للتعديل من الأدمن؛ رفع رقم الإصدار يطلب توقيعاً جديداً)
insert into public.app_settings(key, value) values ('provider_agreement_version', '1')
  on conflict (key) do nothing;

-- 6) دوال مساعدة
create or replace function private.is_provider()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.profiles p join public.service_providers s on s.id = p.id
                 where p.id::text = auth.uid()::text and p.role::text = 'provider' and s.is_active and not coalesce(s.is_itqan,false));
$$;

create or replace function private.provider_signed()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.provider_agreements a
                 where a.provider_id::text = auth.uid()::text
                   and a.version = coalesce((select value::int from public.app_settings where key = 'provider_agreement_version'), 1));
$$;

create or replace function private.provider_owns_request(rid text)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select private.is_provider() and private.provider_signed() and exists (
    select 1 from public.service_requests r where r.id::text = rid and r.assigned_provider_id::text = auth.uid()::text
      and r.status::text not in ('cancelled'));
$$;

-- 7) حماية: العميل لا يُسند طلبه لمكتب
create or replace function private.guard_service_requests()
 returns trigger language plpgsql security definer set search_path to 'public', 'pg_temp' as $function$
declare c text; prot text[] := array['client_id','final_company_name','final_cr_number','final_entity_type','incorporation_completed_at','simam_sync_status','company_name','cr_number','created_at','id','path','assigned_provider_id','assigned_at'];
  v_path text;
begin
  if coalesce(current_setting('app.trusted_rpc', true),'') = 'on' or private.is_admin() then return new; end if;
  if tg_op = 'INSERT' then
    new.status := 'pending_admin_review';
    new.assigned_provider_id := null; new.assigned_at := null;
    select incorporation_path into v_path from public.clients where id::text = new.client_id::text;
    new.path := coalesce(v_path, 'foreign_investment');
    return new;
  end if;
  if old.status::text <> 'pending_admin_review' then
    raise exception 'لا يمكن تعديل الطلب بعد بدء المعالجة' using errcode='42501';
  end if;
  if new.status::text is distinct from old.status::text then
    raise exception 'لا يمكن تغيير حالة الطلب' using errcode='42501';
  end if;
  foreach c in array prot loop
    if (to_jsonb(new) ->> c) is distinct from (to_jsonb(old) ->> c) then
      raise exception 'الحقل % محمي', c using errcode='42501';
    end if;
  end loop;
  return new;
end $function$;

-- ملفات المراحل: نسجّل من رفعها فعلاً
create or replace function private.guard_stage_documents()
 returns trigger language plpgsql security definer set search_path to 'public', 'pg_temp' as $function$
begin
  if private.is_admin() then new.uploaded_by_role := 'admin';
  elsif private.is_provider() then new.uploaded_by_role := 'admin'; -- يظهر للعميل كأنه من إتقان
  else new.uploaded_by_role := 'client'; end if;
  if new.file_path !~ '^[0-9a-fA-F-]{36}/[A-Za-z0-9._/-]{1,200}$' then raise exception 'مسار الملف غير صالح' using errcode='42501'; end if;
  new.file_name := left(regexp_replace(coalesce(new.file_name,'file'), '[<>"''`&]', '', 'g'), 150);
  return new;
end $function$;

-- 8) قراءة الملفات: المكتب يقرأ مستندات عميل طلبه المسند فقط
create or replace function private.can_read_object(p_bucket text, p_name text)
 returns boolean language plpgsql stable security definer set search_path to 'public', 'storage', 'pg_temp' as $function$
declare v_uid text := auth.uid()::text; ok boolean := false;
begin
  if v_uid is null then return false; end if;
  if private.is_admin() then return true; end if;
  if split_part(p_name, '/', 1) = v_uid then return true; end if;
  -- المكتب الشريك: مستندات العميل + ملفات مراحل طلبه المسند
  if private.is_provider() and private.provider_signed() then
    begin
      select exists (select 1 from public.documents d join public.service_requests r on r.client_id::text = d.client_id::text
                      where d.file_path = p_name and r.assigned_provider_id::text = v_uid and r.status::text <> 'cancelled') into ok;
      if ok then return true; end if;
      select exists (select 1 from public.stage_documents sd join public.request_stages s on s.id::text = sd.stage_id::text
                       join public.service_requests r on r.id::text = s.request_id::text
                      where sd.file_path = p_name and r.assigned_provider_id::text = v_uid) into ok;
      if ok then return true; end if;
    exception when others then null; end;
    return false;
  end if;
  if p_bucket <> 'offer-attachments' then return false; end if;
  begin
    select exists (select 1 from public.offers o join public.service_requests r on r.id::text = o.request_id::text
                    where r.client_id::text = v_uid
                      and p_name in (coalesce(o.pdf_file_path,''), coalesce(o.provider_signature_path,''), coalesce(o.provider_stamp_path,''), coalesce(o.client_signature_path,''))) into ok;
    if ok then return true; end if;
  exception when others then null; end;
  begin
    select exists (select 1 from public.contracts c where c.client_id::text = v_uid and p_name in (coalesce(c.itqan_signature_path,''), coalesce(c.client_signature_path,''))) into ok;
    if ok then return true; end if;
  exception when others then null; end;
  begin
    select exists (select 1 from public.stage_documents d join public.request_stages s on s.id::text = d.stage_id::text
                     join public.service_requests r on r.id::text = s.request_id::text
                    where r.client_id::text = v_uid and d.file_path = p_name) into ok;
    if ok then return true; end if;
  exception when others then null; end;
  begin
    select exists (select 1 from public.post_incorp_requests q where q.client_id::text = v_uid
                    and p_name in (coalesce(q.provider_signature_path,''), coalesce(q.provider_stamp_path,''))) into ok;
    if ok then return true; end if;
  exception when others then null; end;
  begin
    select exists (select 1 from public.post_incorp_contracts pc where pc.client_id::text = v_uid
                    and p_name in (coalesce(pc.itqan_signature_path,''), coalesce(pc.client_signature_path,''))) into ok;
    if ok then return true; end if;
  exception when others then null; end;
  return false;
end $function$;

-- 9) دوال المكتب (RPC)
create or replace function public.provider_accept_invite(p_token text)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare v public.provider_invites; v_email text; v_role text;
begin
  perform private.rate_limit('provider_invite', 10, interval '1 hour');
  select * into v from public.provider_invites where token = p_token;
  if v.id is null or v.used_at is not null or v.expires_at < now() then raise exception 'رابط الدعوة غير صالح أو منتهٍ'; end if;
  select email into v_email from auth.users where id = auth.uid();
  if lower(btrim(v_email)) <> lower(btrim(v.email)) then raise exception 'سجّل الدخول بالبريد الذي وصلته عليه الدعوة: %', v.email; end if;
  select role::text into v_role from public.profiles where id = auth.uid();
  if v_role = 'admin' then raise exception 'حساب الأدمن لا يصبح مكتباً شريكاً'; end if;
  if exists (select 1 from public.service_requests where client_id = auth.uid()) then
    raise exception 'هذا البريد مرتبط بحساب عميل لديه طلبات؛ استخدم بريداً آخر للمكتب';
  end if;
  perform set_config('app.role_change_ok','on',true);
  update public.profiles set role = 'provider' where id = auth.uid();
  insert into public.service_providers(id, company_name, specialty, is_verified, is_active, is_itqan, service_types)
    values (auth.uid(), v.company_name, array_to_string(v.service_types, ','), true, true, false, v.service_types)
    on conflict (id) do update set company_name = excluded.company_name, is_active = true, is_verified = true, service_types = excluded.service_types;
  update public.provider_invites set used_at = now(), used_by = auth.uid() where id = v.id;
  perform private.notify_admins_internal('انضم مكتب شريك', v.company_name, 'admin/providers.html');
  return json_build_object('ok', true);
end $$;

create or replace function public.provider_agreement_status()
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
declare v int; s public.provider_agreements;
begin
  if not private.is_provider() then raise exception 'غير مصرّح' using errcode='42501'; end if;
  v := coalesce((select value::int from public.app_settings where key = 'provider_agreement_version'), 1);
  select * into s from public.provider_agreements where provider_id = auth.uid() and version = v;
  return json_build_object('version', v, 'signed', s.id is not null, 'signed_at', s.signed_at, 'signer_name', s.signer_name,
    'company_name', (select company_name from public.service_providers where id = auth.uid()));
end $$;

create or replace function public.provider_sign_agreement(p_name text, p_snapshot text)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare v int; n text := btrim(coalesce(p_name,''));
begin
  if not private.is_provider() then raise exception 'غير مصرّح' using errcode='42501'; end if;
  perform private.rate_limit('provider_sign', 10, interval '1 hour');
  if char_length(n) < 3 or char_length(n) > 120 then raise exception 'اكتب الاسم الكامل للمفوّض بالتوقيع'; end if;
  if char_length(coalesce(p_snapshot,'')) < 200 then raise exception 'نص الاتفاقية غير مكتمل'; end if;
  v := coalesce((select value::int from public.app_settings where key = 'provider_agreement_version'), 1);
  insert into public.provider_agreements(provider_id, version, signer_name, agreement_hash, agreement_snapshot)
    values (auth.uid(), v, n, md5(p_snapshot), left(p_snapshot, 60000))
    on conflict (provider_id, version) do nothing;
  perform private.notify_admins_internal('وقّع مكتب شريك الاتفاقية', (select company_name from public.service_providers where id = auth.uid()), 'admin/providers.html');
  return json_build_object('ok', true);
end $$;

create or replace function public.provider_my_requests()
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not (private.is_provider() and private.provider_signed()) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  return coalesce((select json_agg(x order by x.assigned_at desc) from (
    select r.id, r.created_at, r.assigned_at, r.status, r.license_type, r.activity_type,
           split_part(coalesce(p.full_name,''), ' ', 1) as client_first_name, c.nationality,
           (select count(*) from public.request_stages s where s.request_id = r.id) as stages_total,
           (select count(*) from public.request_stages s where s.request_id = r.id and s.status = 'completed') as stages_done,
           (select count(*) from public.request_stages s where s.request_id = r.id and s.status = 'waiting_client') as stages_waiting
      from public.service_requests r
      left join public.profiles p on p.id = r.client_id
      left join public.clients c on c.id = r.client_id
     where r.assigned_provider_id = auth.uid() and r.status::text <> 'cancelled') x), '[]'::json);
end $$;

create or replace function public.provider_request_detail(p_request uuid)
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
declare r public.service_requests;
begin
  if not private.provider_owns_request(p_request::text) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  select * into r from public.service_requests where id = p_request;
  return json_build_object(
    'request', json_build_object('id', r.id, 'created_at', r.created_at, 'assigned_at', r.assigned_at, 'status', r.status,
       'license_type', r.license_type, 'activity_type', r.activity_type, 'activity_description', r.activity_description,
       'ownership_type', r.ownership_type, 'notes', r.notes, 'entrepreneur_data', coalesce(r.entrepreneur_data, '{}'::jsonb) - 'email' - 'phone'),
    'client', (select json_build_object('full_name', p.full_name, 'nationality', c.nationality)
                 from public.profiles p left join public.clients c on c.id = p.id where p.id = r.client_id),
    'documents', coalesce((select json_agg(json_build_object('id', d.id, 'doc_type', d.doc_type, 'file_path', d.file_path, 'uploaded_at', d.uploaded_at) order by d.uploaded_at desc)
                 from public.documents d where d.client_id = r.client_id), '[]'::json),
    'stages', coalesce((select json_agg(json_build_object('id', s.id, 'stage_order', s.stage_order, 'stage_name', s.stage_name, 'status', s.status,
                 'admin_note', s.admin_note, 'client_reply_text', s.client_reply_text, 'client_replied_at', s.client_replied_at,
                 'started_at', s.started_at, 'completed_at', s.completed_at,
                 'files', coalesce((select json_agg(json_build_object('file_path', sd.file_path, 'file_name', sd.file_name, 'uploaded_at', sd.uploaded_at, 'by', sd.uploaded_by_role))
                                     from public.stage_documents sd where sd.stage_id = s.id), '[]'::json)) order by s.stage_order)
                 from public.request_stages s where s.request_id = r.id), '[]'::json));
end $$;

create or replace function public.provider_update_stage(p_stage uuid, p_status text, p_note text default null)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.request_stages; v_client uuid; n text := nullif(btrim(coalesce(p_note,'')), '');
begin
  select * into s from public.request_stages where id = p_stage;
  if s.id is null or not private.provider_owns_request(s.request_id::text) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  perform private.rate_limit('provider_stage', 120, interval '1 hour');
  if p_status not in ('in_progress','waiting_client','completed') then raise exception 'حالة غير صالحة'; end if;
  if p_status = 'waiting_client' and n is null then raise exception 'اكتب ما المطلوب من العميل'; end if;
  if n is not null and char_length(n) > 1500 then raise exception 'الملاحظة طويلة'; end if;
  perform set_config('app.trusted_rpc','on',true);
  update public.request_stages set
     status = p_status,
     started_at = coalesce(started_at, now()),
     completed_at = case when p_status = 'completed' then now() else null end,
     waiting_on_client = (p_status = 'waiting_client'),
     admin_note = coalesce(n, admin_note),
     updated_by = auth.uid()
   where id = p_stage;
  -- الطلب يصبح «قيد التنفيذ» أول ما يبدأ المكتب العمل
  update public.service_requests set status = 'in_progress' where id = s.request_id and status::text = 'offer_selected';
  select client_id into v_client from public.service_requests where id = s.request_id;
  if p_status = 'waiting_client' then
    perform private.notify(v_client, 'فريق إتقان بحاجة لردّك', left(n, 120), 'client/journey.html');
  elsif p_status = 'completed' then
    perform private.notify(v_client, 'اكتملت مرحلة: ' || s.stage_name, 'تابع رحلة تأسيس شركتك', 'client/journey.html');
  end if;
  perform private.notify_admins_internal('تحديث من مكتب شريك: ' || s.stage_name, coalesce(n, p_status), 'admin/journey-tracker.html?request_id=' || s.request_id);
  return json_build_object('ok', true);
end $$;

create or replace function public.provider_add_stage_file(p_stage uuid, p_path text, p_name text)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare s public.request_stages;
begin
  select * into s from public.request_stages where id = p_stage;
  if s.id is null or not private.provider_owns_request(s.request_id::text) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  if p_path is null or p_path not like (auth.uid()::text || '/%') then raise exception 'مسار الملف غير صالح' using errcode='42501'; end if;
  perform private.rate_limit('provider_file', 60, interval '1 hour');
  insert into public.stage_documents(stage_id, file_path, file_name) values (p_stage, p_path, p_name);
  perform private.notify_admins_internal('ملف جديد من مكتب شريك', s.stage_name, 'admin/journey-tracker.html?request_id=' || s.request_id);
  return json_build_object('ok', true);
end $$;

revoke all on function public.provider_accept_invite(text), public.provider_agreement_status(), public.provider_sign_agreement(text,text),
  public.provider_my_requests(), public.provider_request_detail(uuid), public.provider_update_stage(uuid,text,text),
  public.provider_add_stage_file(uuid,text,text) from public, anon;
grant execute on function public.provider_accept_invite(text), public.provider_agreement_status(), public.provider_sign_agreement(text,text),
  public.provider_my_requests(), public.provider_request_detail(uuid), public.provider_update_stage(uuid,text,text),
  public.provider_add_stage_file(uuid,text,text) to authenticated;
