-- محادثة الطلب: العميل ↔ إتقان ↔ المكتب الشريك في مكان واحد
-- العميل يرى كل ما يكتبه المكتب أو الأدمن باسم «فريق إتقان»، ولا يرى الملاحظات الداخلية.
create table if not exists public.request_messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.service_requests(id) on delete cascade,
  sender_id uuid not null default auth.uid(),
  sender_role text not null check (sender_role in ('client','admin','provider')),
  visibility text not null default 'all' check (visibility in ('all','internal')),
  body text,
  file_path text,
  file_name text,
  bucket text,
  created_at timestamptz not null default now(),
  check (coalesce(char_length(body),0) > 0 or file_path is not null)
);
create index if not exists request_messages_req_idx on public.request_messages(request_id, created_at);
alter table public.request_messages enable row level security;
drop policy if exists admin_all on public.request_messages;
create policy admin_all on public.request_messages for all using (private.is_admin()) with check (private.is_admin());
-- لا قراءة مباشرة لغير الأدمن: القراءة والإرسال عبر الدوال فقط

create table if not exists public.request_message_reads (
  user_id uuid not null,
  request_id uuid not null references public.service_requests(id) on delete cascade,
  last_read_at timestamptz not null default now(),
  primary key (user_id, request_id)
);
alter table public.request_message_reads enable row level security;
drop policy if exists own_select on public.request_message_reads;
create policy own_select on public.request_message_reads for select using (user_id = auth.uid());

-- دور المستخدم في طلب معيّن
create or replace function private.request_chat_role(p_request uuid)
returns text language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null then return null; end if;
  if private.is_admin() then return 'admin'; end if;
  if exists (select 1 from public.service_requests r where r.id = p_request and r.client_id = auth.uid()) then return 'client'; end if;
  if private.provider_owns_request(p_request::text) then return 'provider'; end if;
  return null;
end $$;

create or replace function public.request_chat_list(p_request uuid)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare v_role text := private.request_chat_role(p_request); v_prov text;
begin
  if v_role is null then raise exception 'غير مصرّح' using errcode='42501'; end if;
  insert into public.request_message_reads(user_id, request_id, last_read_at) values (auth.uid(), p_request, now())
    on conflict (user_id, request_id) do update set last_read_at = now();
  select sp.company_name into v_prov from public.service_requests r left join public.service_providers sp on sp.id = r.assigned_provider_id where r.id = p_request;
  return json_build_object(
    'role', v_role,
    'provider_name', case when v_role = 'client' then null else v_prov end,
    'client_name', case when v_role = 'client' then null else (select split_part(coalesce(p.full_name,''),' ',1) from public.service_requests r join public.profiles p on p.id = r.client_id where r.id = p_request) end,
    'messages', coalesce((select json_agg(json_build_object(
        'id', m.id, 'created_at', m.created_at, 'body', m.body, 'file_name', m.file_name, 'file_path', m.file_path, 'bucket', m.bucket,
        'visibility', m.visibility, 'mine', m.sender_id = auth.uid(),
        -- العميل لا يميّز بين الأدمن والمكتب: كلاهما «فريق إتقان»
        'from', case when v_role = 'client' then (case when m.sender_role = 'client' then 'client' else 'itqan' end) else m.sender_role end
      ) order by m.created_at)
      from public.request_messages m
      where m.request_id = p_request and (v_role <> 'client' or m.visibility = 'all')), '[]'::json));
end $$;

create or replace function public.request_chat_send(p_request uuid, p_body text, p_visibility text default 'all', p_file_path text default null, p_file_name text default null, p_bucket text default null)
returns json language plpgsql security definer set search_path = public, pg_temp as $$
declare v_role text := private.request_chat_role(p_request); b text := nullif(btrim(coalesce(p_body,'')),''); v_vis text := coalesce(p_visibility,'all');
  r public.service_requests; v_title text;
begin
  if v_role is null then raise exception 'غير مصرّح' using errcode='42501'; end if;
  perform private.rate_limit('request_chat', 120, interval '1 hour');
  if b is null and p_file_path is null then raise exception 'اكتب رسالة أو أرفق ملفاً'; end if;
  if b is not null and char_length(b) > 3000 then raise exception 'الرسالة طويلة'; end if;
  if v_role = 'client' then v_vis := 'all'; end if;
  if v_vis not in ('all','internal') then raise exception 'قيمة غير صالحة'; end if;
  if p_file_path is not null then
    if p_file_path !~ '^[0-9a-fA-F-]{36}/[A-Za-z0-9._/-]{1,200}$' or (v_role <> 'admin' and p_file_path not like auth.uid()::text || '/%') then
      raise exception 'مسار الملف غير صالح' using errcode='42501';
    end if;
    if coalesce(p_bucket,'') not in ('client-documents','offer-attachments') then raise exception 'مخزن غير صالح'; end if;
  end if;
  insert into public.request_messages(request_id, sender_id, sender_role, visibility, body, file_path, file_name, bucket)
    values (p_request, auth.uid(), v_role, v_vis, b, p_file_path, left(regexp_replace(coalesce(p_file_name,''), '[<>"''`&]', '', 'g'), 150), p_bucket);
  select * into r from public.service_requests where id = p_request;
  v_title := left(coalesce(b, 'ملف مرفق'), 90);
  -- الإشعارات
  if v_role = 'client' then
    perform private.notify_admins_internal('رسالة من العميل على طلبه', v_title, 'admin/journey-tracker.html?request_id=' || p_request);
    if r.assigned_provider_id is not null then perform private.notify(r.assigned_provider_id, 'رسالة جديدة من العميل', v_title, 'provider/request.html?id=' || p_request); end if;
  elsif v_role = 'provider' then
    perform private.notify_admins_internal(case when v_vis = 'internal' then 'ملاحظة داخلية من المكتب' else 'المكتب راسل العميل' end, v_title, 'admin/journey-tracker.html?request_id=' || p_request);
    if v_vis = 'all' then perform private.notify(r.client_id, 'رسالة جديدة من فريق إتقان', v_title, 'client/journey.html#chat'); end if;
  else
    if v_vis = 'all' then perform private.notify(r.client_id, 'رسالة جديدة من فريق إتقان', v_title, 'client/journey.html#chat'); end if;
    if r.assigned_provider_id is not null then perform private.notify(r.assigned_provider_id, case when v_vis = 'internal' then 'ملاحظة من إتقان' else 'رسالة جديدة على الطلب' end, v_title, 'provider/request.html?id=' || p_request); end if;
  end if;
  return json_build_object('ok', true);
end $$;

-- عدد غير المقروء لطلبات المستخدم (للشارات)
create or replace function public.request_chat_unread()
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null then return '[]'::json; end if;
  return coalesce((select json_agg(json_build_object('request_id', x.request_id, 'unread', x.n)) from (
    select m.request_id, count(*) n from public.request_messages m
     where m.sender_id <> auth.uid()
       and private.request_chat_role(m.request_id) is not null
       and (private.request_chat_role(m.request_id) <> 'client' or m.visibility = 'all')
       and m.created_at > coalesce((select last_read_at from public.request_message_reads rr where rr.user_id = auth.uid() and rr.request_id = m.request_id), 'epoch')
     group by m.request_id) x), '[]'::json);
end $$;

revoke all on function public.request_chat_list(uuid), public.request_chat_send(uuid,text,text,text,text,text), public.request_chat_unread() from public, anon;
grant execute on function public.request_chat_list(uuid), public.request_chat_send(uuid,text,text,text,text,text), public.request_chat_unread() to authenticated;

-- قراءة مرفقات المحادثة
create or replace function private.chat_file_ok(p_name text)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.request_messages m where m.file_path = p_name
                   and private.request_chat_role(m.request_id) is not null
                   and (private.request_chat_role(m.request_id) <> 'client' or m.visibility = 'all'));
$$;

drop policy if exists mubtada_chat_read on storage.objects;
create policy mubtada_chat_read on storage.objects for select
  using (bucket_id = any (array['client-documents','offer-attachments']) and private.chat_file_ok(name));
