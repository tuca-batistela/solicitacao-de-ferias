# Spec — Fase 2: Colaborador solicita e acompanha

Fonte: `docs/fases.md` (fase 2) e `docs/PRD.md` (S01, S05, S06, N01, N04, N05, RT02, RT03, seções 8 e 13).
A fase 1 continua aberta. Esta spec não a conclui e não avança para as fases 3 a 5.

## O que esta fase entrega

Depois do login, o colaborador cai na tela de cadastro, preenche, confirma, envia e consulta só as próprias solicitações.

### S01 — Cadastro (`/solicitar`)

Campos da tela, todos obrigatórios para enviar:

- quem solicitou — persiste em `nome`
- data da solicitação — persiste em `data_envio` (a seção 8 só guarda essa data; a tela não cria outra coluna de data)
- se falou com a equipe antes de solicitar — sim ou não
- data completa de saída pretendida
- quantidade de dias (inteiro, no mínimo 1)

O colaborador revê o cadastro e confirma antes de enviar. Só a confirmação grava. O status inicial gravado é `enviado para o gestor`. Em seguida ele vê esse status, que é o sinal de que o gestor recebeu.

### S06 — Prazo mínimo, na mesma tela de cadastro

Na hora de solicitar, o colaborador vê que o prazo mínimo é 15 dias antes do início, e a primeira data de saída que esse prazo aceita.

O dia de referência é hoje no fuso `America/Sao_Paulo`, o mesmo no navegador, no servidor e no banco. A regra não usa a data digitada no campo "data da solicitação".

- **RT02:** se não falou com a equipe, não envia.
- **RT03:** se faltam menos de 15 dias para a data de saída, não envia. Com 15 dias, envia.

A trava vale na tela, de novo na ação do servidor, e no insert do banco. Um pedido que fure a regra não fica gravado.

### S05 — Consulta (`/minhas-solicitacoes`)

Tela só de consulta das próprias solicitações, com:

- data de envio
- status de aprovação
- quanto tempo já passou desde a data de envio (calculado na tela, sem coluna nova): `0 dias`, `1 dia`, `N dias`

### De quem é a solicitação

A S05 pede as solicitações da pessoa que entrou. `nome` é o texto "quem solicitou", digitado na tela, e não identifica a conta. A linha guarda `solicitante_id` com o `auth.uid()` de quem confirmou o envio. Não é campo de negócio da seção 8. É o vínculo que separa a lista de cada colaborador.

- select: só a linha em que `solicitante_id` é o usuário logado
- insert: só o papel colaborador, só com o próprio `solicitante_id`, com os campos preenchidos, `falou_com_equipe` verdadeiro, saída com 15 dias ou mais e status `enviado para o gestor`

O menu de Solicitar e Minhas solicitações aparece só para o papel colaborador.

## Necessidades, regras e pronto quando

### Necessidades

- **N01** — campos completos para o gestor receber a solicitação (S01)
- **N04** — quando enviou, status e tempo decorrido (S05)
- **N05** — prazo mínimo visível no momento de solicitar (S06)

N03 e N06 a N11 não entram.

### Regras

- **RT02** e **RT03**, na S01

RT01, RT04 e RT05 não entram.

### Pronto quando

O da fase 2 em `docs/fases.md`:

- depois do login, o colaborador preenche, confirma e envia pela tela
- vê se o gestor recebeu (status `enviado para o gestor`)
- na consulta vê data, status e tempo decorrido
- pedido sem conversa com a equipe não é enviado
- pedido com menos de 15 dias de antecedência não é enviado

Os "pronto quando" da seção 13 que sustentam isso são os de S01, S05 e S06. Os demais (S02–S04, S07–S11, RT01) não são aceite desta fase.

## O que NÃO entra nesta fase

- Telas e funções S02, S03, S04, S07, S08, S09, S10 e S11.
- Regras RT01, RT04 e RT05.
- Necessidades N03, N06, N07, N08, N09, N10 e N11.
- Aprovação ou recusa do gestor, aviso ao gestor, leitura da negativa.
- Dashboard e avisos do DP, impressão e chamado para assinar.
- A equipe do colaborador entrar para aprovar.
- Fluxo AS-IS.
- Colunas de negócio fora da seção 8. Não gravar data de retorno, motivo da recusa nem data de leitura. `solicitante_id` é só o vínculo de acesso descrito acima.
- Cadastro público.
