# Fases — Solicitação de Férias

Checklist de construção. Fonte: `docs/PRD.md` (TO-BE, seções 6–9, 11 e 13).

Fora desta lista (seção 4): a equipe do colaborador entrar para aprovar, e o DP imprimir o recibo de férias neste sistema. O DP só indica o status. Não recriar o fluxo AS-IS.

- [x] **Fase 1 — Acesso, template e persistência**
  - Adaptar o template Next.js: manter o AppShell e os componentes de UI, trocar o menu pelo do produto e ocultar as telas de demonstração.
  - Supabase (single-tenant), com migrations do que o sistema guarda (data de envio, nome, data de saída pretendida, quantidade de dias, se falou com a equipe) e do ciclo de status.
  - Login obrigatório. O seed/script cria o 1º usuário admin. Sem `/cadastro` público. Novos usuários (colaborador, gestor, DP) só pelo admin, convite ou SSO.
  - **Pronto quando:** o admin do seed entra; colaborador, gestor e DP entram com usuários criados por ele; não há cadastro aberto; o menu não mostra o showcase; uma solicitação e o status dela persistem no Supabase.
  - Entregue: login, seed dos quatro papéis, menu do produto e persistência no Supabase. Sem cadastro público. Pendente: nada.

- [x] **Fase 2 — Colaborador solicita e acompanha** (S01, S05, S06, RT02, RT03)
  - Tela de cadastro com quem solicitou, data da solicitação, se falou com a equipe, data completa de saída e quantidade de dias. Confirmação antes de enviar. Status inicial: enviado para o gestor.
  - Na mesma tela, o colaborador vê o prazo mínimo de 15 dias. O envio trava se ele não falou com a equipe ou se faltam menos de 15 dias para o início.
  - Consulta das próprias solicitações: data de envio, status de aprovação e quanto tempo já passou.
  - **Pronto quando:** depois do login, o colaborador preenche, confirma e envia pela tela, vê se o gestor recebeu, e na consulta vê data, status e tempo decorrido; pedidos sem conversa com a equipe ou com menos de 15 dias de antecedência não são enviados.
  - Entregue: `/solicitar` com confirmação e as travas de equipe e 15 dias; `/minhas-solicitacoes` com data, status e tempo decorrido. Pendente: nada.

- [x] **Fase 3 — Gestor vê prazos e decide** (S02, S03, S04, RT01)
  - Solicitações recebidas, pendentes primeiro, da mais antiga para a mais nova, com o prazo final de 10 dias a partir da data de solicitação.
  - Dashboard do que precisa aprovar, do que já foi aprovado e do mais urgente pela data de solicitação.
  - Aceite ou recusa. Na recusa, o motivo é obrigatório: Dados faltantes, Não combinou com a equipe, ou Outros.
  - **Pronto quando:** o gestor abre o sistema, lê as solicitações com o prazo de cada uma, aceita um pedido e, ao recusar outro, grava um dos motivos; as datas de solicitação e de resposta ficam guardadas (base do IND02) e o motivo "Dados faltantes" fica contável (base do IND01).
  - Entregue: `/recebidas` com prazo final, `/painel` e aceite ou recusa com motivo obrigatório. Pendente: nada.

- [x] **Fase 4 — Avisos do gestor e leitura da negativa** (S07, S11)
  - Aviso ao gestor quando chega uma nova solicitação.
  - Quando a recusa é enviada, o colaborador lê a negativa e dá aceite. O sistema guarda a data dessa leitura para o gestor.
  - **Pronto quando:** o gestor recebe o aviso da nova solicitação, visualiza e sai; depois de uma recusa, o colaborador lê, dá aceite, e o gestor vê a data em que a negativa foi lida.
  - Entregue: aviso em `/avisos`, leitura da negativa em `/minhas-solicitacoes` e data da leitura visível para o gestor. Pendente: nada.

- [x] **Fase 5 — DP finaliza o processo** (S08, S09, S10, RT04, RT05)
  - Dashboard dos processos abertos, dos que aguardam assinatura, de com quem está o processo e há quanto tempo.
  - Aviso do que ainda não começou a ser atendido por alguém do DP, e aviso do que está perto de encerrar o prazo de resposta.
  - Se a aprovação do gestor chegou com menos de 10 dias para o início das férias, o DP não consegue dar seguimento. O chamado para o colaborador assinar só segue com no mínimo 5 dias de antecedência. Sem impressão de recibo neste sistema.
  - **Pronto quando:** o DP vê o que está pendente de iniciar, o que aguarda assinatura, com quem está e há quanto tempo; dá aceite no aviso de prazo; não encaminha aprovação com menos de 10 dias para o início; registra o chamado de assinatura só com 5 dias ou mais de antecedência; confirma o status e encerra o processo.
  - Entregue: dashboard em `/processos`, avisos em `/avisos-dp`, travas de 10 e 5 dias e encerramento com confirmação. Migration `20261215223000_dp_finaliza.sql` aplicada. Impressão do recibo continua fora.
