-- Transaction-only fixtures. No sign-up messages are sent; all rows roll back.
begin;
insert into auth.users (id, email) values
('11111111-1111-4111-8111-111111111111', 'rls-a@example.invalid'),
('22222222-2222-4222-8222-222222222222', 'rls-b@example.invalid'),
('33333333-3333-4333-8333-333333333333', 'rls-c@example.invalid');
insert into public.profiles (user_id, full_name) values ('22222222-2222-4222-8222-222222222222','Private Customer B');
insert into public.addresses (user_id, recipient_name, phone, line1, city, state, pincode)
values ('22222222-2222-4222-8222-222222222222','Customer B','9876543210','Test street','Hyderabad','Telangana','500001');
insert into public.products (id,name,seed,published) values ('rls-hidden-fixture','Hidden fixture','TEST',false);
insert into public.product_variants (product_id, volume_ml, price_paise) values ('rls-hidden-fixture',1000,100);
insert into public.orders (id,user_id,subtotal_paise,total_paise,shipping_address) values
('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','11111111-1111-4111-8111-111111111111',44900,44900,'{}'),
('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','22222222-2222-4222-8222-222222222222',44900,44900,'{}');
insert into public.order_items (order_id,variant_id,product_name,volume_ml,quantity,unit_price_paise,line_total_paise)
select o.id,v.id,'Fixture oil',1000,1,44900,44900 from public.orders o cross join public.product_variants v
where o.id in ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb')
and v.product_id='groundnut' and v.volume_ml=1000;

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}',true);
do $$
declare affected integer;
begin
  if (select count(*) from public.profiles) <> 0 then raise exception 'Other profile leaked'; end if;
  insert into public.profiles (user_id,full_name) values ('11111111-1111-4111-8111-111111111111','Customer A');
  update public.profiles set full_name='Updated A' where user_id='11111111-1111-4111-8111-111111111111';
  if (select count(*) from public.profiles where full_name='Updated A') <> 1 then raise exception 'Own profile update failed'; end if;
  begin
    insert into public.profiles (user_id) values ('33333333-3333-4333-8333-333333333333');
    raise exception 'Cross-user profile insert allowed';
  exception when insufficient_privilege then null; end;
  begin
    update public.profiles set user_id='33333333-3333-4333-8333-333333333333' where user_id='11111111-1111-4111-8111-111111111111';
    raise exception 'Profile ownership reassignment allowed';
  exception when insufficient_privilege then null; end;
  update public.profiles set full_name='Attack' where user_id='22222222-2222-4222-8222-222222222222';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Other profile updated'; end if;
  if (select count(*) from public.addresses) <> 0 then raise exception 'Other address leaked'; end if;
  insert into public.addresses (user_id,recipient_name,phone,line1,city,state,pincode)
  values ('11111111-1111-4111-8111-111111111111','Customer A','9876543210','Test street','Hyderabad','Telangana','500001');
  update public.addresses set line1='Updated test street' where user_id='11111111-1111-4111-8111-111111111111';
  if (select count(*) from public.addresses where line1='Updated test street') <> 1 then raise exception 'Own address update failed'; end if;
  begin
    insert into public.addresses (user_id,recipient_name,phone,line1,city,state,pincode)
    values ('22222222-2222-4222-8222-222222222222','Attack','9876543210','Test street','Hyderabad','Telangana','500001');
    raise exception 'Other address insert allowed';
  exception when insufficient_privilege then null; end;
  begin
    update public.addresses set user_id='22222222-2222-4222-8222-222222222222' where user_id='11111111-1111-4111-8111-111111111111';
    raise exception 'Address ownership reassignment allowed';
  exception when insufficient_privilege then null; end;
  delete from public.addresses where user_id='22222222-2222-4222-8222-222222222222';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Other address deleted'; end if;
  delete from public.addresses where user_id='11111111-1111-4111-8111-111111111111';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Own address delete failed'; end if;
  if (select count(*) from public.orders) <> 1 then raise exception 'Order ownership isolation failed'; end if;
  if not exists (select 1 from public.orders where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa') then raise exception 'Own order missing'; end if;
  if (select count(*) from public.order_items) <> 1 then raise exception 'Order item ownership isolation failed'; end if;
  begin
    update public.orders set payment_status='paid' where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    raise exception 'Customer could forge payment';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.orders (subtotal_paise,total_paise,shipping_address) values (0,0,'{}');
    raise exception 'Customer could bypass server order creation';
  exception when insufficient_privilege then null; end;
  begin
    delete from public.orders where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    raise exception 'Customer could delete order';
  exception when insufficient_privilege then null; end;
  begin
    perform 1 from public.inventory;
    raise exception 'Customer could read private inventory';
  exception when insufficient_privilege then null; end;
  if exists (select 1 from public.products where id='rls-hidden-fixture') then raise exception 'Unpublished product leaked'; end if;
  if exists (select 1 from public.product_variants where product_id='rls-hidden-fixture') then raise exception 'Unpublished variant leaked'; end if;
end $$;
reset role;
set local role anon;
do $$
begin
  if (select count(*) from public.products where id='groundnut') <> 1 then raise exception 'Public product unreadable'; end if;
  if exists (select 1 from public.products where id='rls-hidden-fixture') then raise exception 'Anonymous hidden product leak'; end if;
  if exists (select 1 from public.product_variants where product_id='rls-hidden-fixture') then raise exception 'Anonymous hidden variant leak'; end if;
  begin
    perform 1 from public.orders;
    raise exception 'Anonymous orders readable';
  exception when insufficient_privilege then null; end;
  begin
    update public.products set name='Attack' where id='groundnut';
    raise exception 'Anonymous product write allowed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
rollback;
select 'PASS: ownership isolation, profile/address access, published catalogue, private inventory and server-only order writes. All fixtures rolled back.' as result;
