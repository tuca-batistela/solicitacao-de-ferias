-- O que o sistema guarda (PRD seção 8) e o status do ciclo.
-- Sem colunas extras, sem lista fechada de status e sem policy pública.

create table public.solicitacoes (
  id uuid primary key default gen_random_uuid(),
  data_envio date,
  nome text,
  data_saida_ferias date,
  quantidade_dias integer,
  falou_com_equipe boolean,
  status text
);

alter table public.solicitacoes enable row level security;
