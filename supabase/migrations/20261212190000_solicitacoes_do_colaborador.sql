-- Liga a solicitação a quem enviou, para a consulta das próprias (fase 2).
-- Sem outras colunas de negócio.

alter table public.solicitacoes
  add column solicitante_id uuid references auth.users (id);

grant select, insert on table public.solicitacoes to authenticated;

create policy solicitacoes_select_proprias
  on public.solicitacoes
  for select
  to authenticated
  using (solicitante_id = auth.uid());

create policy solicitacoes_insert_proprias
  on public.solicitacoes
  for insert
  to authenticated
  with check (
    solicitante_id = auth.uid()
    and coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'colaborador'
  );
