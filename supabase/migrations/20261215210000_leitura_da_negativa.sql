-- Data em que o colaborador leu a negativa e deu aceite (S11).
-- O aviso de solicitação nova não ganha coluna: é o que ainda está pendente.

alter table public.solicitacoes
  add column data_leitura date;

alter table public.solicitacoes
  add constraint solicitacoes_data_leitura
  check (
    data_leitura is null
    or status = 'recusado pelo gestor'
  );

create policy solicitacoes_update_leitura
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'colaborador'
    and solicitante_id = auth.uid()
    and status = 'recusado pelo gestor'
    and data_leitura is null
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'colaborador'
    and solicitante_id = auth.uid()
    and status = 'recusado pelo gestor'
    and data_leitura = (timezone('America/Sao_Paulo', now()))::date
  );

create or replace function public.travar_dados_da_solicitacao()
returns trigger
language plpgsql
as $$
declare
  papel text := coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '');
begin
  if papel = 'gestor' then
    if new.nome is distinct from old.nome
      or new.data_envio is distinct from old.data_envio
      or new.data_saida_ferias is distinct from old.data_saida_ferias
      or new.quantidade_dias is distinct from old.quantidade_dias
      or new.falou_com_equipe is distinct from old.falou_com_equipe
      or new.solicitante_id is distinct from old.solicitante_id
      or new.data_leitura is distinct from old.data_leitura
    then
      raise exception 'A resposta do gestor não altera os dados da solicitação.';
    end if;
    return new;
  end if;

  if papel = 'colaborador' then
    if new.nome is distinct from old.nome
      or new.data_envio is distinct from old.data_envio
      or new.data_saida_ferias is distinct from old.data_saida_ferias
      or new.quantidade_dias is distinct from old.quantidade_dias
      or new.falou_com_equipe is distinct from old.falou_com_equipe
      or new.solicitante_id is distinct from old.solicitante_id
      or new.status is distinct from old.status
      or new.data_resposta is distinct from old.data_resposta
      or new.motivo_recusa is distinct from old.motivo_recusa
    then
      raise exception 'A leitura não altera a solicitação.';
    end if;

    if old.status is distinct from 'recusado pelo gestor'
      or old.data_leitura is not null
      or new.data_leitura is distinct from (timezone('America/Sao_Paulo', now()))::date
    then
      raise exception 'A leitura só vale uma vez, no dia do aceite.';
    end if;
  end if;

  return new;
end;
$$;
