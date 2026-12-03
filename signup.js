-- شغّل الملف ده في Supabase > SQL Editor
-- بيعمل دالة register_user اللي شاشة إنشاء الحساب بتناديها.
-- ملاحظة: بتحفظ رمز المرور بنفس الطريقة اللي دالة login عندك شغالة بيها (نص عادي في عمود password).
-- راجع أسماء الأعمدة تحت وتأكد إنها زي جدول public.users عندك.

create or replace function public.register_user(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role   text := trim(coalesce(p_payload->>'user_role', ''));
  v_name   text := trim(coalesce(p_payload->>'user_name', ''));
  v_phone  text := trim(coalesce(p_payload->>'phone_number', ''));
  v_pass   text := coalesce(p_payload->>'password', '');
  v_new_id uuid; -- لو id عندك bigint غيّرها لـ bigint
begin
  -- الرتب المسموحة للتسجيل الذاتي فقط (يمنع أي حد يسجّل نفسه أدمن)
  if v_role not in ('تاجر', 'فنى') then
    return jsonb_build_object('success', false, 'message', 'نوع الحساب غير مسموح');
  end if;
  if v_name = '' then
    return jsonb_build_object('success', false, 'message', 'الاسم مطلوب');
  end if;
  if v_phone !~ '^01[0125][0-9]{8}$' then
    return jsonb_build_object('success', false, 'message', 'رقم الهاتف غير صحيح');
  end if;
  if length(v_pass) < 6 then
    return jsonb_build_object('success', false, 'message', 'رمز المرور قصير');
  end if;
  if exists (select 1 from users where phone_number = v_phone) then
    return jsonb_build_object('success', false, 'message', 'رقم الهاتف مسجّل بالفعل');
  end if;

  if v_role = 'تاجر' then
    insert into users (user_role, user_name, phone_number, whatsapp_number, gmail, password,
                       store_name, store_city, store_region, store_area, store_address)
    values (v_role, v_name, v_phone, nullif(p_payload->>'whatsapp_number',''), nullif(p_payload->>'gmail',''), v_pass,
            p_payload->>'store_name', p_payload->>'store_city', p_payload->>'store_region',
            p_payload->>'store_area', p_payload->>'store_address')
    returning id into v_new_id;
  else
    insert into users (user_role, user_name, phone_number, whatsapp_number, gmail, password,
                       shop_name, shop_city, shop_region, shop_area, shop_address)
    values (v_role, v_name, v_phone, nullif(p_payload->>'whatsapp_number',''), nullif(p_payload->>'gmail',''), v_pass,
            p_payload->>'shop_name', p_payload->>'shop_city', p_payload->>'shop_region',
            p_payload->>'shop_area', p_payload->>'shop_address')
    returning id into v_new_id;
  end if;

  return jsonb_build_object('success', true, 'id', v_new_id, 'message', 'تم إنشاء الحساب بنجاح');
end;
$$;

-- السماح للزائر (غير المسجّل) باستدعاء الدالة
grant execute on function public.register_user(jsonb) to anon, authenticated;
