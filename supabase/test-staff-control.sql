-- Self-cleaning test: acts as the admin and as a worker, then rolls everything back by raising an error with the results.
do $$
declare adm uuid; clk uuid; r text := ''; r2 text; n int;
begin
  select id into adm from public.pe_profiles where role = 'admin' limit 1;
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  clk := public.pe_create_staff('test.worker@example.com', 'Testpass123', 'Test Worker', 'clerk');
  r := r || 'create_staff=ok; ';
  insert into public.pe_records (col, id, data) values ('ycash', 'zz-test-y', '{"earned":900}'), ('docs', 'zz-test-inv', '{"kind":"invoice","no":"INV-T"}');
  -- become the worker
  perform set_config('request.jwt.claims', json_build_object('sub', clk, 'role', 'authenticated')::text, true);
  insert into public.pe_records (col, id, data) values ('trips', 'zz-test-t', '{"no":"TRP-T","status":"booked","rate":12000}');
  insert into public.pe_records (col, id, data) values ('ycash', 'zz-test-y2', '{"earned":500}');
  r := r || 'worker insert trip+cash=ok; ';
  select count(*) into n from public.pe_records where col = 'ycash' and id like 'zz-test%'; r := r || 'worker sees cash rows=' || n || '; ';
  select count(*) into n from public.pe_records where col = 'docs' and id = 'zz-test-inv'; r := r || 'worker sees invoice=' || n || '; ';
  update public.pe_records set data = data || '{"status":"transit"}' where col = 'trips' and id = 'zz-test-t'; r := r || 'worker status change=ok; ';
  begin update public.pe_records set data = data || '{"rate":1}' where col = 'trips' and id = 'zz-test-t'; r := r || 'worker rate change=ALLOWED(BAD); ';
  exception when others then r := r || 'worker rate change=blocked; '; end;
  delete from public.pe_records where col = 'trips' and id = 'zz-test-t'; get diagnostics n = row_count; r := r || 'worker delete rows=' || n || '; ';
  select count(*) into n from public.pe_audit; r := r || 'worker sees audit rows=' || n || '; ';
  begin perform public.pe_create_staff('x2@example.com', 'Testpass123', 'X', 'admin'); r := r || 'worker create staff=ALLOWED(BAD); ';
  exception when others then r := r || 'worker create staff=blocked; '; end;
  begin update public.pe_profiles set role = 'admin' where id = clk; get diagnostics n = row_count; r := r || 'worker self-promote rows=' || n || '; ';
  exception when others then r := r || 'worker self-promote=blocked; '; end;
  perform public.pe_seen('open'); perform public.pe_denied('test attempt');
  -- back to the admin
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  select count(*) into n from public.pe_audit where uid = clk; r := r || 'admin sees worker audit rows=' || n || '; ';
  select string_agg(action || ':' || coalesce(col, ''), ',' order by id) into r2 from public.pe_audit where uid = clk; r := r || 'log=' || coalesce(r2, '') || '; ';
  delete from public.pe_records where col = 'trips' and id = 'zz-test-t'; get diagnostics n = row_count; r := r || 'admin delete rows=' || n || '; ';
  raise exception 'TEST RESULTS (all rolled back): %', r;
end $$;
