# Spec — Fase 5: DP finaliza o processo

Fonte: `docs/fases.md` (fase 5) e `docs/PRD.md` (S08, S09, S10, N08, N09, N10, RT04, RT05, seções 4, 8 e 13).
As fases 1 a 4 continuam abertas. Esta spec não as conclui.

Não há integração externa no MVP. O aviso é dentro do sistema. Sem e-mail e sem SMTP. Sem impressão de recibo: o DP só indica o status.

## O que esta fase entrega

O DP vê os processos que o gestor aprovou, inicia o atendimento, chama o colaborador para assinar e encerra. O prazo de resposta que esta fase usa é o que já existe: 10 dias corridos depois da data de solicitação.

### S09 — Processos (`/processos`)

Três listas, todas visíveis:

- **Abertos** — `aprovado pelo gestor`, `em atendimento no DP` e `aguardando assinatura`
- **Aguardando assinatura** — só `aguardando assinatura`
- **Encerrados** — `encerrado`, com a data da confirmação

Pendentes de iniciar primeiro. Dentro de cada grupo, do que espera há mais tempo para o mais recente. Encerrados, da confirmação mais recente para a mais antiga.

Em cada processo aberto a linha mostra quem pediu, a data de saída, a quantidade de dias, o status, com quem está e há quanto tempo. O tempo é calculado na tela, no mesmo texto da fase 2 (`0 dias`, `1 dia`, `N dias`).

Com quem está, conforme o status:

- `aprovado pelo gestor` — Ainda não iniciado. O tempo conta de `data_resposta`, quando a aprovação chegou.
- `em atendimento no DP` — o e-mail de quem iniciou. O tempo conta de `data_etapa`.
- `aguardando assinatura` — o colaborador (`nome`). O tempo conta de `data_etapa`. A linha também mostra quem do DP iniciou.

As ações ficam nesta tela:

- **Iniciar atendimento**, só a partir de `aprovado pelo gestor`, se a RT04 permitir
- **Chamar para assinar**, só a partir de `em atendimento no DP`, se a RT04 e a RT05 permitirem
- **Encerrar**, só a partir de `aguardando assinatura`. O diálogo confirma; só a confirmação grava `encerrado`

Sair é o menu.

### S08 — O que ainda não foi iniciado (`/avisos-dp`)

Enquanto existir ao menos um `aprovado pelo gestor`, o DP vê o aviso no topo das telas dele: um processo, ou a quantidade, se forem vários. O aviso leva a `/avisos-dp`.

Nessa lista ele vê quem pediu, a data da aprovação e a data de saída. Sair é o menu. Não há botão de encerrar o aviso, e ver o aviso não inicia o atendimento.

O aviso some quando o processo deixa de estar `aprovado pelo gestor`. Não há coluna de “já vi”.

### S10 — Prazo de resposta, na mesma tela de avisos

O processo entra neste aviso quando o prazo final é hoje ou já passou, ele ainda não está `encerrado` e o DP ainda não deu aceite. Com o prazo final amanhã, não entra. Não há outro número de dias.

A lista mostra quem pediu e o prazo final. O botão **Aceitar aviso** grava o aceite de todos os que estão na lista, de uma vez. O aceite não muda o status nem os outros dados. Cada processo entra uma vez só.

`data_aceite_prazo` é o dia do aceite, hoje em `America/Sao_Paulo`. O aviso daquele processo não volta.

### RT04 — Sem seguimento

A comparação é `data_saida_ferias` menos `data_resposta`. Com menos de 10 dias, o DP não inicia e não chama para assinar. Com 10 dias, segue. O processo permanece `aprovado pelo gestor`. Não há status novo de recusa nem motivo do DP.

A trava vale na tela, de novo na ação do servidor, e no update do banco.

### RT05 — Chamado para assinar

O chamado só sai de `em atendimento no DP` para `aguardando assinatura`. O dia de referência é hoje em `America/Sao_Paulo`. Com 5 dias ou mais até a saída, registra. Com menos, não. Não há impressão, recibo nem PDF.

A trava vale na tela, de novo na ação do servidor, e no update do banco.

### O que a ação grava

O PRD não nomeia o status depois que o DP recebe a aprovação. O ciclo diz que o DP recebe a aprovação e pede ao colaborador que finalize assinando. Os status desta fase são:

- `em atendimento no DP`
- `aguardando assinatura`
- `encerrado`

Três colunas, só o que o pronto quando pede:

- `atendido_por` — e-mail de quem no DP iniciou. É o login que o sistema já mostra, não um perfil novo. Fica gravado nas etapas seguintes.
- `data_etapa` — o dia em que o processo entrou na etapa atual, hoje em `America/Sao_Paulo`. Ao mudar de etapa, a data é a da etapa nova. Ao encerrar, é o dia da confirmação.
- `data_aceite_prazo` — o dia do aceite do aviso de prazo, ou vazio

A ação não altera nome, datas do pedido, quantidade de dias, conversa com a equipe, quem solicitou, data de resposta, motivo nem data de leitura.

Qualquer usuário com papel dp vê os processos e pode agir. `atendido_por` registra quem iniciou; não trava o processo nessa pessoa.

- select: papel dp, nos status `aprovado pelo gestor`, `em atendimento no DP`, `aguardando assinatura` e `encerrado`
- update: papel dp, só na transição correspondente, com a data de hoje e a trava da RT04 ou da RT05 quando ela vale

O menu de Avisos e Processos aparece só para o papel dp. Depois do login, o DP cai em `/processos`.

## Necessidades, regras e pronto quando

### Necessidades

- **N08** — aviso do que ainda não começou a ser atendido (S08)
- **N09** — abertos, aguardando assinatura, com quem está e há quanto tempo (S09)
- **N10** — aviso do que está no fim do prazo de resposta, com aceite (S10)

N01, N03, N04, N05, N06, N07 e N11 não entram.

### Regras

- **RT04**, ao iniciar e ao chamar para assinar
- **RT05**, ao chamar para assinar

RT01, RT02 e RT03 não mudam.

### Pronto quando

O da fase 5 em `docs/fases.md`:

- o DP vê o que está pendente de iniciar, o que aguarda assinatura, com quem está e há quanto tempo
- dá aceite no aviso de prazo
- não encaminha aprovação com menos de 10 dias para o início
- registra o chamado de assinatura só com 5 dias ou mais de antecedência
- confirma o status e encerra o processo

Os "pronto quando" da seção 13 que sustentam isso são os de S08, S09 e S10. Os demais não são aceite desta fase.

## O que NÃO entra nesta fase

- Telas e funções S01, S02, S03, S04, S05, S06, S07 e S11. O status novo aparece na consulta que já existe; esta fase não refaz essa consulta.
- Regras RT01, RT02 e RT03.
- Necessidades N01, N03, N04, N05, N06, N07 e N11.
- Impressão do recibo e qualquer chamado para imprimir. O botão é só o chamado para assinar.
- E-mail, SMTP e qualquer integração externa.
- A equipe do colaborador entrar para aprovar.
- Fluxo AS-IS.
- Cadastro público.
- Motivo de recusa do DP e status de recusa do DP.
- Coluna além de `atendido_por`, `data_etapa` e `data_aceite_prazo`.
