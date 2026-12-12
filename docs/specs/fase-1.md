# Spec — Fase 1: Acesso, template e persistência

Fonte: `docs/fases.md` (fase 1) e `docs/PRD.md` (seções 4, 8, 9 e 16).
Nenhum Must (seção 5), nenhuma regra TO-BE (seção 7) e nenhum "pronto quando" da seção 13 pertence a esta fase. O aceite daqui é o da fase 1 em `docs/fases.md`, apoiado na seção 9 e na adaptação do template (seção 16).

## O que esta fase entrega

Três personas do escopo IN (seção 4) precisam conseguir entrar: colaborador, gestor e DP. Esta fase cobre só o entrar e o login, mais a base em que as fases seguintes gravam a solicitação. Solicitar férias, ver status na tela, aprovar, reprovar e o DP finalizar ficam para as fases 2 a 5.

### Template (seção 16)

- Partir do template Next.js já fornecido. Não recriar o projeto.
- Manter o AppShell (`components/layout/app-shell.tsx`) e os componentes em `components/ui/`. Não reinstalar a biblioteca.
- shadcn/ui já vem no template. Componentes que faltarem, só os que esta fase usar, pelo fluxo oficial do shadcn.
- Trocar o menu (`lib/nav.ts`) para o produto: tirar do usuário final o showcase (Componentes, Cores, Gráficos, CRUD demo).
- Não criar nesta fase as telas do MVP (S01–S11). Itens de menu dessas telas entram na fase que as construir.

### Persistência (seções 8 e 9)

- Supabase (Postgres + Auth + APIs), ou BaaS equivalente. Sem outro banco.
- Single-tenant: uma organização. Sem isolamento por cliente ou empresa.
- Multi-usuário, com login.
- Migrations versionadas nesta entrega, geradas só a partir do que o sistema guarda e do ciclo de status. Sem colunas extras.
- Origem dos dados: digitação nas telas do PRD. Sem importação e sem API como fonte principal.
- Segredos só em variável de ambiente. Nada de senha no PRD nem no repositório.
- O que a migration persiste na solicitação:
  - data de envio
  - nome
  - data de saída de férias pretendida
  - a quantidade de dias que quer sair de férias
  - se falou com a equipe (sim/não) antes de solicitar
  - o status do pedido, no ciclo da seção 8: colaborador faz login, vê ou solicita, gestor recebe e responde, DP recebe a aprovação e pede ao colaborador que finalize assinando
- O PRD não nomeia os status intermediários, só o ciclo acima. O único nome de status já fixado no PRD é o inicial da S01 ("enviado para o gestor"), e ele não é aplicado nesta fase — a tela que o grava é a fase 2. Nesta fase o status é um dado persistido, sem transições de tela.

### Acesso (seção 9)

- Login obrigatório.
- O primeiro usuário nasce por seed/script (ou painel do provedor) na subida do ambiente, e nasce admin.
- Senha real só por variável de ambiente ou fluxo seguro.
- Não publicar `/cadastro` aberto.
- Novos usuários (colaborador, gestor, DP) só por admin, convite ou SSO.
- E-mails de reset: templates padrão do Supabase Auth, com redirect/site URL configurados. Sem SMTP custom — nenhum Must pede.

## Necessidades, regras e pronto quando

### Necessidades (seção 5)

Nenhuma. N01 e N03 a N11 são telas e avisos das fases 2 a 5. Não existe N02 no PRD.

### Regras TO-BE (seção 7)

Nenhuma. RT01 a RT05 valem nas fases 3, 2 e 5, na ordem em que `docs/fases.md` as liga às telas.

### Pronto quando

O da fase 1 em `docs/fases.md`:

- o admin do seed entra
- colaborador, gestor e DP entram com usuários criados por ele
- não há cadastro aberto
- o menu não mostra o showcase
- uma solicitação e o status dela persistem no Supabase

Os "pronto quando" da seção 13 (S01 a S11, e RT01) não são aceite desta fase.

## O que NÃO entra nesta fase

- Telas e funções S01, S02, S03, S04, S05, S06, S07, S08, S09, S10 e S11.
- Regras RT01, RT02, RT03, RT04 e RT05.
- Necessidades N01, N03, N04, N05, N06, N07, N08, N09, N10 e N11.
- Indicadores IND01 e IND02 como tela ou contagem. As datas e o motivo que os alimentam são das fases 2 e 3.
- Aprovação pela equipe do colaborador (seção 4, OUT). A equipe não entra no sistema.
- Impressão do recibo de férias (seção 4, OUT). O DP não imprime neste sistema.
- Fluxo AS-IS (e-mail, sistema de DP da empresa, papel).
- Integração externa (seção 10: nenhuma no MVP).
- SMTP custom.
- Multi-tenant.
- Cadastro público.
- Importação ou API como fonte dos registros.
- IA. Todos os Must marcados no PRD estão com IA = N.

## Ponto em aberto para validação

A seção 9 permite três caminhos para os usuários depois do admin: admin, convite ou SSO. O PRD não escolhe um. Esta spec não escolhe. O aceite exige que colaborador, gestor e DP consigam entrar sem `/cadastro` público, com o primeiro usuário admin vindo do seed.
