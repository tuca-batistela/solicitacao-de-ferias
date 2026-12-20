# Spec — Fase 3: Gestor vê prazos e decide

Fonte: `docs/fases.md` (fase 3) e `docs/PRD.md` (S02, S03, S04, N03, N07, RT01, IND01, IND02, seções 8 e 13).
As fases 1 e 2 continuam abertas. Esta spec não as conclui e não avança para as fases 4 e 5.

## O que esta fase entrega

Depois do login, o gestor cai na lista de solicitações recebidas. Lê cada uma com o prazo final, aceita ou recusa, e no painel vê o que falta aprovar, o que já foi aprovado e o que é mais urgente.

### S02 e S03 — Solicitações recebidas (`/recebidas`)

S02 é a ordenação desta tela, não uma rota própria.

A lista mostra todas as solicitações da organização. Pendentes primeiro (`enviado para o gestor`), e dentro de cada grupo da data de solicitação mais antiga para a mais nova.

Em cada linha, o gestor lê:

- quem solicitou
- data da solicitação (`data_envio`)
- prazo final: 10 dias corridos depois da data de solicitação
- data de saída, quantidade de dias e se falou com a equipe
- status

O prazo é a data, calculada na tela. Responder depois dela continua permitido: o IND02 só conta a demora, e esta fase não monta o indicador nem trava a decisão.

Sair da tela é o menu. Não há botão extra de encerrar a leitura.

### S04 — Painel (`/painel`)

Três listas, todas visíveis:

- **Preciso aprovar** — pendentes, da mais antiga para a mais nova, com aceite e recusa
- **Aprovadas** — status `aprovado pelo gestor`
- **Mais urgentes** — as pendentes de novo, da data de solicitação mais antiga para a mais nova, com o prazo final em destaque

O aceite e a recusa também estão na lista de recebidas. A decisão vale nos dois lugares. Só uma pendente pode ser respondida, e só uma vez.

### RT01 — Recusa

A recusa não grava sem um motivo. Os motivos são só estes, sem texto livre:

- `Dados faltantes`
- `Não combinou com a equipe`
- `Outros`

`Dados faltantes` é o texto gravado, o mesmo que o IND01 conta. O aceite não grava motivo.

### O que a resposta grava

A seção 8 já guarda a data de solicitação em `data_envio`. Esta fase acrescenta só o que o pronto quando pede para a base dos indicadores:

- `data_resposta` — o dia da decisão, hoje em `America/Sao_Paulo`
- `motivo_recusa` — um dos três textos, ou vazio no aceite

O PRD não nomeia o status depois da resposta. O ciclo diz que o gestor responde e o DP, numa fase seguinte, recebe a aprovação. Os status desta resposta são:

- `aprovado pelo gestor`
- `recusado pelo gestor`

A resposta não altera nome, datas do pedido, quantidade de dias, conversa com a equipe nem quem solicitou.

O gestor vê todas as solicitações. Não há coluna de gestor: a organização é uma só, e a S03 pede todas.

- select: papel gestor
- update: papel gestor, só a partir de `enviado para o gestor`, com a data de resposta de hoje e o motivo coerente com o status

O menu destas duas telas aparece só para o papel gestor.

## Necessidades, regras e pronto quando

### Necessidades

- **N03** — prazo final de cada solicitação recebida (S02, S03)
- **N07** — o que aprovar, o que foi aprovado e o mais urgente pela data de solicitação (S04)

N01, N04, N05 e N06 a N11 não entram.

### Regras

- **RT01**, na recusa

RT02 e RT03 continuam na fase 2. RT04 e RT05 não entram.

### Pronto quando

O da fase 3 em `docs/fases.md`:

- o gestor abre o sistema e lê as solicitações com o prazo de cada uma
- aceita um pedido
- ao recusar outro, grava um dos três motivos
- a data de solicitação e a data de resposta ficam guardadas
- o motivo `Dados faltantes` fica gravado de forma contável

Os "pronto quando" da seção 13 que sustentam isso são os de S02, S03, S04 e RT01. Os demais não são aceite desta fase.

## O que NÃO entra nesta fase

- Telas e funções S01, S05, S06, S07, S08, S09, S10 e S11.
- Regras RT02, RT03, RT04 e RT05.
- Necessidades N01, N04, N05, N06, N08, N09, N10 e N11.
- Aviso de nova solicitação e a leitura da negativa pelo colaborador. Não gravar a data dessa leitura.
- Dashboard, avisos e status do DP. Sem impressão e sem chamado para assinar.
- Tela ou contagem de IND01 e IND02. Esta fase só deixa a data de resposta e o motivo gravados.
- A equipe do colaborador entrar para aprovar.
- Fluxo AS-IS.
- Cadastro público.
- Texto livre no motivo "Outros".
