-- Inventory is deliberately server-only; retain an explicit deny policy.
create policy inventory_server_only on public.inventory for all to anon, authenticated using (false) with check (false);
