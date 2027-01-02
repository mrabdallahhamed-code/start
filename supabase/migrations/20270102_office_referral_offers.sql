-- إحالة الطلب لمكتب شريك: المكتب يقدّم عرضه، وإتقان تحصّل من العميل وتدفع للمكتب 80% من أتعابه (عمولة إتقان 20%)
alter table public.service_requests add column if not exists assignment_mode text not null default 'direct' check (assignment_mode in ('direct','referral'));
alter table public.offers add column if not exists office_id uuid references public.service_providers(id) on delete set null,
  add column if not exists itqan_commission_pct numeric;

-- المكتب يقدّم أو يعدّل عرضه على طلب أُحيل إليه (قبل قبول العميل فقط)
create or replace function public.provider_submit_offer(p_request uuid, p jsonb)
returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare r public.service_requests; v_itqan uuid; v_id uuid; v_price numeric;
begin
  if not private.provider_owns_request(p_request::text) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  select * into r from public.service_requests where id = p_request;
  if r.assignment_mode <> 'referral' then raise exception 'هذا الطلب تخدمه إتقان مباشرة، ولا يُقدَّم عليه عرض من المكتب'; end if;
  if exists (select 1 from public.offers where request_id = p_request and status = 'accepted') then raise exception 'قبل العميل عرضاً على هذا الطلب، لا يمكن تعديله'; end if;
  v_price := nullif(p->>'price','')::numeric;
  if v_price is null or v_price <= 0 then raise exception 'اكتب قيمة الأتعاب'; end if;
  if nullif(p->>'duration_days','')::int is null then raise exception 'اكتب مدة التنفيذ'; end if;
  if jsonb_array_length(coalesce(p->'scope_items','[]'::jsonb)) = 0 then raise exception 'اكتب الخدمات المشمولة'; end if;
  select id into v_itqan from public.service_providers where is_itqan = true limit 1;
  select id into v_id from public.offers where request_id = p_request and office_id = auth.uid() and status = 'submitted' limit 1;
  if v_id is null then
    insert into public.offers(request_id, provider_id, office_id, itqan_commission_pct, status, price, duration_days, scope_items, required_documents_list, government_fees, payment_schedule, exclusions_notes, provider_signature_name)
    values (p_request, v_itqan, auth.uid(), 20, 'submitted', v_price, (p->>'duration_days')::int, coalesce(p->'scope_items','[]'), coalesce(p->'required_documents_list','[]'), coalesce(p->'government_fees','[]'), p->>'payment_schedule', p->>'exclusions_notes', p->>'signature_name')
    returning id into v_id;
    perform private.notify(r.client_id, 'وصلك عرض سعر لطلبك', 'راجع العرض واعتمده لبدء التنفيذ', 'client/offers.html');
    perform private.notify_admins_internal('مكتب شريك قدّم عرضاً على طلب محال', (select company_name from public.service_providers where id = auth.uid()), 'admin/requests.html');
  else
    update public.offers set price = v_price, duration_days = (p->>'duration_days')::int, scope_items = coalesce(p->'scope_items','[]'), required_documents_list = coalesce(p->'required_documents_list','[]'),
      government_fees = coalesce(p->'government_fees','[]'), payment_schedule = p->>'payment_schedule', exclusions_notes = p->>'exclusions_notes', provider_signature_name = p->>'signature_name'
     where id = v_id;
    perform private.notify(r.client_id, 'تم تحديث عرض السعر لطلبك', 'راجع العرض المحدَّث', 'client/offers.html');
  end if;
  return v_id;
end $$;
grant execute on function public.provider_submit_offer(uuid, jsonb) to authenticated;

-- عند قبول العميل لعرض مكتب: يُسجَّل للمكتب مستحقه (80% من الأتعاب) تلقائياً
create or replace function private.office_offer_accepted() returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.status = 'accepted' and old.status is distinct from 'accepted' and new.office_id is not null
     and not exists (select 1 from public.provider_dues where request_id = new.request_id and provider_id = new.office_id) then
    insert into public.provider_dues(provider_id, request_id, amount, description, status)
    values (new.office_id, new.request_id, round(new.price * (100 - coalesce(new.itqan_commission_pct,20)) / 100, 2),
            'أتعاب المكتب ' || new.price || ' ر.س بعد خصم عمولة إتقان ' || coalesce(new.itqan_commission_pct,20) || '%', 'due');
    perform private.notify(new.office_id, 'اعتمد العميل عرضك ✓', 'ابدأ التنفيذ وحدّث المراحل من صفحة الطلب', 'provider/request.html?id=' || new.request_id);
  end if;
  return new;
end $$;
drop trigger if exists office_offer_accepted on public.offers;
create trigger office_offer_accepted after update of status on public.offers for each row execute function private.office_offer_accepted();

-- بيانات الطلب للمكتب: نوع الإسناد وعرضه الحالي
create or replace function public.provider_my_offer(p_request uuid)
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not private.provider_owns_request(p_request::text) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  return json_build_object(
    'mode', (select assignment_mode from public.service_requests where id = p_request),
    'accepted', exists (select 1 from public.offers where request_id = p_request and status = 'accepted'),
    'offer', (select row_to_json(o) from (select id, status, price, duration_days, scope_items, required_documents_list, government_fees, payment_schedule, exclusions_notes, provider_signature_name, created_at, client_approved_at
               from public.offers where request_id = p_request and office_id = auth.uid() order by created_at desc limit 1) o));
end $$;
grant execute on function public.provider_my_offer(uuid) to authenticated;

-- قائمة طلبات المكتب: إضافة نوع الإسناد وهل قدّم عرضاً
create or replace function public.provider_my_requests()
returns json language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not (private.is_provider() and private.provider_signed()) then raise exception 'غير مصرّح' using errcode='42501'; end if;
  return coalesce((select json_agg(x order by x.assigned_at desc) from (
    select r.id, r.created_at, r.assigned_at, r.status, r.license_type, r.activity_type, r.assignment_mode,
           split_part(coalesce(p.full_name,''), ' ', 1) as client_first_name, c.nationality,
           (select o.status from public.offers o where o.request_id = r.id and o.office_id = auth.uid() order by o.created_at desc limit 1) as my_offer_status,
           exists (select 1 from public.offers o where o.request_id = r.id and o.status = 'accepted') as offer_accepted,
           (select count(*) from public.request_stages s where s.request_id = r.id) as stages_total,
           (select count(*) from public.request_stages s where s.request_id = r.id and s.status = 'completed') as stages_done,
           (select count(*) from public.request_stages s where s.request_id = r.id and s.status = 'waiting_client') as stages_waiting
      from public.service_requests r
      left join public.profiles p on p.id = r.client_id
      left join public.clients c on c.id = r.client_id
     where r.assigned_provider_id = auth.uid() and r.status::text <> 'cancelled') x), '[]'::json);
end $$;
