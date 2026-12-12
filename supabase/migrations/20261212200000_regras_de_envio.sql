-- Trava o insert do colaborador nas regras RT02 e RT03.
-- O dia de referência é hoje em America/Sao_Paulo.
-- Com 15 dias de antecedência o envio passa; com menos, não.

drop policy if exists solicitacoes_insert_proprias on public.solicitacoes;

create policy solicitacoes_insert_proprias
  on public.solicitacoes
  for insert
  to authenticated
  with check (
    solicitante_id = auth.uid()
    and coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'colaborador'
    and falou_com_equipe is true
    and data_saida_ferias >= (timezone('America/Sao_Paulo', now()))::date + 15
    and data_envio is not null
    and nome is not null
    and length(btrim(nome)) > 0
    and quantidade_dias is not null
    and quantidade_dias >= 1
    and status = 'enviado para o gestor'
  );
