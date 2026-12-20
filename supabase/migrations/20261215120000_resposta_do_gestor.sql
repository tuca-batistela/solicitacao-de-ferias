-- Resposta do gestor: data da decisão e motivo da recusa.
-- Base do IND02 (datas) e do IND01 (motivo "Dados faltantes" contável).
-- Não altera os dados que o colaborador enviou.

alter table public.solicitacoes
  add column data_resposta date,
  add column motivo_recusa text;

alter table public.solicitacoes
  add constraint solicitacoes_motivo_recusa
  check (
    motivo_recusa is null
    or motivo_recusa in (
      'Dados faltantes',
      'Não combinou com a equipe',
      'Outros'
    )
  );

alter table public.solicitacoes
  add constraint solicitacoes_resposta_coerente
  check (
    (
      status = 'aprovado pelo gestor'
      and motivo_recusa is null
      and data_resposta is not null
    )
    or (
      status = 'recusado pelo gestor'
      and motivo_recusa is not null
      and data_resposta is not null
    )
    or (
      status is distinct from 'aprovado pelo gestor'
      and status is distinct from 'recusado pelo gestor'
    )
  );

grant update on table public.solicitacoes to authenticated;

create policy solicitacoes_select_gestor
  on public.solicitacoes
  for select
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'gestor'
  );

create policy solicitacoes_update_gestor
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'gestor'
    and status = 'enviado para o gestor'
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'gestor'
    and data_resposta = (timezone('America/Sao_Paulo', now()))::date
    and (
      (
        status = 'aprovado pelo gestor'
        and motivo_recusa is null
      )
      or (
        status = 'recusado pelo gestor'
        and motivo_recusa in (
          'Dados faltantes',
          'Não combinou com a equipe',
          'Outros'
        )
      )
    )
  );

create or replace function public.travar_dados_da_solicitacao()
returns trigger
language plpgsql
as $$
begin
  if coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') <> 'gestor' then
    return new;
  end if;

  if new.nome is distinct from old.nome
    or new.data_envio is distinct from old.data_envio
    or new.data_saida_ferias is distinct from old.data_saida_ferias
    or new.quantidade_dias is distinct from old.quantidade_dias
    or new.falou_com_equipe is distinct from old.falou_com_equipe
    or new.solicitante_id is distinct from old.solicitante_id
  then
    raise exception 'A resposta do gestor não altera os dados da solicitação.';
  end if;

  return new;
end;
$$;

create trigger solicitacoes_travar_dados
  before update on public.solicitacoes
  for each row
  execute function public.travar_dados_da_solicitacao();
