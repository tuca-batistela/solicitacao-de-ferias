# Spec — Fase 4: Avisos do gestor e leitura da negativa

Fonte: `docs/fases.md` (fase 4) e `docs/PRD.md` (S07, S11, N06, N11, seções 8, 10 e 13).
As fases 1 a 3 continuam abertas. Esta spec não as conclui e não avança para a fase 5.

Não há integração externa no MVP. O aviso é dentro do sistema. Sem e-mail e sem SMTP.

## O que esta fase entrega

O gestor é avisado quando chega uma solicitação. Quando ele recusa, o colaborador lê a negativa, dá aceite, e o gestor vê a data dessa leitura.

### S07 — Aviso de nova solicitação (`/avisos`)

Uma solicitação nova é a que ainda está `enviado para o gestor`.

Enquanto existir ao menos uma, o gestor vê o aviso no topo das telas dele: uma solicitação, ou a quantidade, se forem várias. O aviso leva a `/avisos`.

Nessa tela ele visualiza cada uma: quem solicitou, a data da solicitação e o prazo final de 10 dias. Sair é o menu. Não há botão extra de encerrar, e ver o aviso não decide a solicitação.

O aviso some quando a solicitação deixa de estar pendente. Não há coluna de “já vi”.

### S11 — Leitura da negativa

A negativa é a solicitação `recusado pelo gestor`, com o motivo gravado na fase 3.

Em **Minhas solicitações**, o colaborador lê o motivo. O aceite **Li e aceito** grava `data_leitura`: o dia do aceite, hoje em `America/Sao_Paulo`. Só a própria solicitação, só uma vez, e sem alterar os outros dados.

O gestor vê essa data em `/avisos`, na lista de negativas lidas, e na linha da solicitação em **Solicitações recebidas**. A data fica guardada para a prova de que o colaborador leu naquele dia.

`data_leitura` só existe numa recusa. O gestor não grava essa data.

## Necessidades, regras e pronto quando

### Necessidades

- **N06** — aviso de que chegou uma nova solicitação (S07)
- **N11** — aviso de que a negativa foi lida, com a data guardada (S11)

N01, N03, N04, N05 e N07 a N10 não entram.

### Regras

Nenhuma regra TO-BE nova. RT01 a RT05 não mudam.

### Pronto quando

O da fase 4 em `docs/fases.md`:

- o gestor recebe o aviso da nova solicitação, visualiza e sai
- depois de uma recusa, o colaborador lê, dá aceite, e o gestor vê a data em que a negativa foi lida

Os "pronto quando" da seção 13 que sustentam isso são os de S07 e S11. Os demais não são aceite desta fase.

## O que NÃO entra nesta fase

- Telas e funções S01, S02, S03, S04, S05, S06, S08, S09 e S10. A leitura da negativa aparece em Minhas solicitações, que já existe; esta fase não refaz essa consulta.
- Regras RT01, RT02, RT03, RT04 e RT05.
- Necessidades N01, N03, N04, N05, N07, N08, N09 e N10.
- Dashboard, avisos e status do DP. Sem impressão e sem chamado para assinar.
- E-mail, SMTP e qualquer integração externa.
- A equipe do colaborador entrar para aprovar.
- Fluxo AS-IS.
- Cadastro público.
- Coluna além de `data_leitura`.
