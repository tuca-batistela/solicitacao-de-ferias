-- DP finaliza: quem iniciou, a data da etapa atual e o aceite do aviso de prazo.
-- RT04 trava o seguimento. RT05 trava o chamado para assinar. Sem impressão.

alter table public.solicitacoes
  add column atendido_por text,
  add column data_etapa date,
  add column data_aceite_prazo date;

alter table public.solicitacoes
  add constraint solicitacoes_etapa_dp
  check (
    (
      status in (
        'em atendimento no DP',
        'aguardando assinatura',
        'encerrado'
      )
      and atendido_por is not null
      and length(btrim(atendido_por)) > 0
      and data_etapa is not null
    )
    or (
      status is distinct from 'em atendimento no DP'
      and status is distinct from 'aguardando assinatura'
      and status is distinct from 'encerrado'
      and atendido_por is null
      and data_etapa is null
    )
  );

alter table public.solicitacoes
  add constraint solicitacoes_aceite_prazo
  check (
    data_aceite_prazo is null
    or status in (
      'aprovado pelo gestor',
      'em atendimento no DP',
      'aguardando assinatura',
      'encerrado'
    )
  );

create policy solicitacoes_select_dp
  on public.solicitacoes
  for select
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status in (
      'aprovado pelo gestor',
      'em atendimento no DP',
      'aguardando assinatura',
      'encerrado'
    )
  );

create policy solicitacoes_update_dp_iniciar
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'aprovado pelo gestor'
    and data_saida_ferias >= data_resposta + 10
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'em atendimento no DP'
    and atendido_por = coalesce(auth.jwt() ->> 'email', '')
    and length(btrim(atendido_por)) > 0
    and data_etapa = (timezone('America/Sao_Paulo', now()))::date
    and data_saida_ferias >= data_resposta + 10
  );

create policy solicitacoes_update_dp_chamar
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'em atendimento no DP'
    and data_saida_ferias >= data_resposta + 10
    and data_saida_ferias >= (timezone('America/Sao_Paulo', now()))::date + 5
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'aguardando assinatura'
    and data_etapa = (timezone('America/Sao_Paulo', now()))::date
    and data_saida_ferias >= data_resposta + 10
    and data_saida_ferias >= (timezone('America/Sao_Paulo', now()))::date + 5
  );

create policy solicitacoes_update_dp_encerrar
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'aguardando assinatura'
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and status = 'encerrado'
    and atendido_por is not null
    and data_etapa = (timezone('America/Sao_Paulo', now()))::date
  );

create policy solicitacoes_update_dp_aceite
  on public.solicitacoes
  for update
  to authenticated
  using (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and data_aceite_prazo is null
    and status in (
      'aprovado pelo gestor',
      'em atendimento no DP',
      'aguardando assinatura'
    )
    and (timezone('America/Sao_Paulo', now()))::date >= data_envio + 10
  )
  with check (
    coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '') = 'dp'
    and data_aceite_prazo = (timezone('America/Sao_Paulo', now()))::date
    and status in (
      'aprovado pelo gestor',
      'em atendimento no DP',
      'aguardando assinatura'
    )
  );

create or replace function public.travar_dados_da_solicitacao()
returns trigger
language plpgsql
as $$
declare
  papel text := coalesce(auth.jwt() -> 'app_metadata' ->> 'papel', '');
  hoje date := (timezone('America/Sao_Paulo', now()))::date;
  email text := coalesce(auth.jwt() ->> 'email', '');
begin
  if papel = 'gestor' then
    if new.nome is distinct from old.nome
      or new.data_envio is distinct from old.data_envio
      or new.data_saida_ferias is distinct from old.data_saida_ferias
      or new.quantidade_dias is distinct from old.quantidade_dias
      or new.falou_com_equipe is distinct from old.falou_com_equipe
      or new.solicitante_id is distinct from old.solicitante_id
      or new.data_leitura is distinct from old.data_leitura
      or new.atendido_por is distinct from old.atendido_por
      or new.data_etapa is distinct from old.data_etapa
      or new.data_aceite_prazo is distinct from old.data_aceite_prazo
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
      or new.atendido_por is distinct from old.atendido_por
      or new.data_etapa is distinct from old.data_etapa
      or new.data_aceite_prazo is distinct from old.data_aceite_prazo
    then
      raise exception 'A leitura não altera a solicitação.';
    end if;

    if old.status is distinct from 'recusado pelo gestor'
      or old.data_leitura is not null
      or new.data_leitura is distinct from hoje
    then
      raise exception 'A leitura só vale uma vez, no dia do aceite.';
    end if;

    return new;
  end if;

  if papel = 'dp' then
    if new.nome is distinct from old.nome
      or new.data_envio is distinct from old.data_envio
      or new.data_saida_ferias is distinct from old.data_saida_ferias
      or new.quantidade_dias is distinct from old.quantidade_dias
      or new.falou_com_equipe is distinct from old.falou_com_equipe
      or new.solicitante_id is distinct from old.solicitante_id
      or new.data_resposta is distinct from old.data_resposta
      or new.motivo_recusa is distinct from old.motivo_recusa
      or new.data_leitura is distinct from old.data_leitura
    then
      raise exception 'O DP não altera os dados da solicitação.';
    end if;

    if old.status = 'aprovado pelo gestor'
      and new.status = 'em atendimento no DP'
    then
      if old.data_saida_ferias < old.data_resposta + 10 then
        raise exception 'A aprovação chegou com menos de 10 dias para o início.';
      end if;
      if new.atendido_por is distinct from email
        or length(btrim(coalesce(new.atendido_por, ''))) = 0
      then
        raise exception 'Quem inicia o atendimento é o DP que está logado.';
      end if;
      if new.data_etapa is distinct from hoje then
        raise exception 'A etapa começa hoje.';
      end if;
      if new.data_aceite_prazo is distinct from old.data_aceite_prazo then
        raise exception 'Iniciar não aceita o aviso de prazo.';
      end if;
      return new;
    end if;

    if old.status = 'em atendimento no DP'
      and new.status = 'aguardando assinatura'
    then
      if old.data_saida_ferias < old.data_resposta + 10 then
        raise exception 'A aprovação chegou com menos de 10 dias para o início.';
      end if;
      if old.data_saida_ferias < hoje + 5 then
        raise exception 'O chamado para assinar só segue com 5 dias ou mais de antecedência.';
      end if;
      if new.atendido_por is distinct from old.atendido_por then
        raise exception 'O chamado não troca quem iniciou.';
      end if;
      if new.data_etapa is distinct from hoje then
        raise exception 'A etapa começa hoje.';
      end if;
      if new.data_aceite_prazo is distinct from old.data_aceite_prazo then
        raise exception 'O chamado não aceita o aviso de prazo.';
      end if;
      return new;
    end if;

    if old.status = 'aguardando assinatura'
      and new.status = 'encerrado'
    then
      if new.atendido_por is distinct from old.atendido_por then
        raise exception 'Encerrar não troca quem iniciou.';
      end if;
      if new.data_etapa is distinct from hoje then
        raise exception 'A confirmação é hoje.';
      end if;
      if new.data_aceite_prazo is distinct from old.data_aceite_prazo then
        raise exception 'Encerrar não aceita o aviso de prazo.';
      end if;
      return new;
    end if;

    if new.status is not distinct from old.status
      and new.atendido_por is not distinct from old.atendido_por
      and new.data_etapa is not distinct from old.data_etapa
      and old.data_aceite_prazo is null
      and new.data_aceite_prazo = hoje
      and old.status in (
        'aprovado pelo gestor',
        'em atendimento no DP',
        'aguardando assinatura'
      )
      and hoje >= old.data_envio + 10
    then
      return new;
    end if;

    raise exception 'O DP só inicia, chama para assinar, encerra ou aceita o aviso de prazo.';
  end if;

  return new;
end;
$$;
