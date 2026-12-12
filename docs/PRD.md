# PRD — Solicitação de Férias

- **Fonte de verdade para construção:** TO-BE (Must, soluções, regras TO-BE, persistência, pronto quando). AS-IS é só contexto — não recriar o processo antigo.

- **Autor:** Edenilson Aparecido Batistela
- **Gerado em:** 06/12/2026, 15:24:32
- **Como construir:** ver seção 16 (instruções para a IA)
- **Persistência (estratégia):** Supabase (ou BaaS equivalente)
- **Origem dos dados:** Digitação nas telas — os registros nascem quando o usuário preenche as telas deste PRD. Não inventar importação/API como fonte principal. Detalhe na seção 9.

## 1. Problema

### Diagnóstico (processo hoje)
- **Processo:** Solicitação de Férias
- **Por que mapeamos (AS-IS):** Entender como as férias são solicitadas e quais as aprovações são necessárias.
- **Início do processo atual:** Colaborador Solicita para o gestor.
- **Fim do processo atual:** Colaborador assina as férias (documento que o dp imprime).

### Atritos encontrados no AS-IS
Dores do processo atual que o produto deve resolver — não são telas nem regras a implementar.

- **AT01** (Informação / impacto Alto): O colaborador esquece de colocar a data completa que vai sair e retornar de férias. Ou falta a quantidade de dias que ele vai sair de férias. — evidência: Sim emails do dia x do colaborador y.
  Varias respostas entre colaborador e gestor solicitando as datas.
- **AT02** (Decisão / impacto Médio): Se o colaborador não tiver falado com a sua equipe antes, pode acontecer que a decisão do gestor tenha que ser cancelada porque varias pessoas pediram férias no mesmo periodo. Isso pode influenciar a decisão do gestor.
- **AT03** (Espera / impacto Médio): Gestor demorar mais do que dez dias para aprovar as férias.
- **AT04** (Decisão / impacto Alto): O colaborador precisa solicitar com pelo menos 15 dias de antecedencia as férias.
- **AT05** (Espera / impacto Médio): O gestor demorar para informar o DP sobre as férias do colaborador
- **AT06** (Informação / impacto Alto): o email do DP é administrado por mais de um colaborador e fica perdido no proprio email de quem recebeu e se ja fez de fato a solicitação. Falta de status claro. — evidência: dia x aconteceu com o colaborador y, e no mês contabilizamos 3 erros.
- **AT07** (Informação / impacto Médio): se o colaborador nao avisar que recebeu a negativa, o gestor fica sem prova que de fato o colaborador recebeu a negativa.

## 2. Objetivos e indicadores

- **Objetivo do produto:** Eu quero substituir o processo atual por email por um sistema onde o gestor o colaborador e o Dp possam entrar e administrar os pedidos de férias. Começando pelo colaborador solicitando, passando pelo gestor aprovando ou não, e para o DP finalizar o processo.

Os indicadores abaixo medem **sucesso do produto em operação** (baseline de hoje → meta depois que o sistema existir). Não são o objetivo do mapeamento AS-IS.

### IND01 — % de dados incompletos na solicitação
- **Fórmula:** O número de vezes que o gestor recusou as férias por estarem faltando dados, ou dados imcompletos.
- **Baseline:** 25%
- **Meta:** 0%
- **Prazo:** 5 dias
- **Como coletar:** Vamos travar para que o colaborador não cadastre faltando informação.

  O gestor no momento que reprovar a solicitação vai precisar indicar o motivo da recusa. Um dos motivos será "dados faltantes". Vamos contar quantas recusas tivemos a cada 30 dias e dessas, quantas serão do motivo "dados faltantes".
- **Ligado a:** AT01

### IND02 — Quantidade de dias para aprovar as férias
- **Fórmula:** A partir da data de solicitação, ter a data que o gestor fez a aprovação ou a recusa. Nesse momento,  calculamos a qtde de dias que demorou. Se ultrapassar mais do que 10 dias, vamos contabilizar 1 ocorrência.
- **Baseline:** 2 a cada 10 (20%)
- **Meta:** 2% (2/100)
- **Prazo:** 60 dias
- **Como coletar:** A cada 30 dias verificar a data entre a resposta do gestor e a data de solicitação. Os processos que forem mais do que 10 dias vamos contabilizar 1 ocorrência.
- **Ligado a:** AT03


## 3. Personas

- Colaborador
- Gestor
- DP
- Equipe de Col

## 4. Escopo IN / OUT

Cerca do **produto desta entrega** (não é a cerca do diagnóstico AS-IS).

### Dentro do escopo (IN)
colaborador precisa conseguir entrar, fazer login, solicitar suas férias e ver o status de como está o pedido. O gestor precisa entrar, ver os pedidos que estão pendentes, aprovar ou reprovar. O DP precisa entrar, ver os pedidos que foram aprovados pelo gestor para finalizar o processo.

### Fora do escopo (OUT)
a equipe do colaborador não precisa entrar no sistema para aprovar. DP não precisa imprimir os pedidos de férias dentro deste sistema que vamos desenvolver pois o DP tem o seu próprio sistema de controle de pagamento de férias. Aqui ele só vai indicar qual é o status.

## 5. Necessidades do MVP (Must)

### N01 — Preciso saber quais são todos os campos que eu preciso enviar para o meu gestor receber a minha solicitação de férias completa.
- **Persona:** Colaborador
- **Benefício:** não errar no preenchimento inicial evitando idas e vindas do gestor me pedindo as informações pendentes.
- **IA?:** N
- **Justificativa IA:** —

### N03 — preciso saber qual é meu prazo final de cada solicitação que recebo
- **Persona:** Gestor
- **Benefício:** não perder o prazo de resposta já que o prazo é de 10 dias a partir da data de solicitação do gestor.
- **IA?:** N
- **Justificativa IA:** —

### N04 — Preciso saber quando que enviei minha solicitação, o status de aprovação e quanto tempo ja se passou.
- **Persona:** Colaborador
- **Benefício:** não ficar perguntando o tempo todo para o meu gestor, diminuir ansiedade e perguntas que estão ainda dentro do prazo.
- **IA?:** N
- **Justificativa IA:** —

### N05 — Preciso saber que no momento que estou solicitando as férias, qual o prazo mínimo para solicitar as férias para não enviar a aprovação sem tempo hábil do meu gestor aprovar.
- **Persona:** Colaborador
- **Benefício:** evitar enviar férias com prazo vencido
- **IA?:** N
- **Justificativa IA:** —

### N06 — Preciso ser notificado de alguma forma que chegou uma nova solicitação de férias.
- **Persona:** Gestor
- **Benefício:** evitar perder prazos.
- **IA?:** N
- **Justificativa IA:** —

### N07 — preciso de um dashboard que liste as férias que eu preciso aprovar, as aprovadas e as mais urgentes com base na data de solicitação;
- **Persona:** Gestor
- **Benefício:** para evitar perder prazos.
- **IA?:** N
- **Justificativa IA:** —

### N08 — preciso saber se o processo que chegou do gestor solicitando as férias de um colaborador já começou a ser atendido ou iniciado o atendimento por alguém do DP.
- **Persona:** DP
- **Benefício:** controlar quais processos estão ainda pendentes de iniciar.
- **IA?:** N
- **Justificativa IA:** —

### N09 — preciso de um dashboard para controlar os processos de férias abertos, quais estão aguardando serem assinados, qual processo está com quem, há qto tempo.
- **Persona:** DP
- **Benefício:** ter o controle e não perder os prazos.
- **IA?:** N
- **Justificativa IA:** —

### N10 — preciso saber quais processos estão próximos de encerrar o prazo de resposta.
- **Persona:** DP
- **Benefício:** evitar perder prazos importantes.
- **IA?:** N
- **Justificativa IA:** —

### N11 — preciso receber uma notificação que a negativa que eu enviei para o colaborador foi lida e guardaria a data que foi lida para que se o colaborador reclamar que não viu, eu tenho a prova que ele leu na data x.
- **Persona:** Gestor
- **Benefício:** ter documentado os prazos que a empresa cumpriu.
- **IA?:** N
- **Justificativa IA:** —


## 6. O que construir (TO-BE)

### Peças desta entrega (por tipo)

#### Telas
- **S01** Tela de cadastro da solicitação de férias pelo colaborador — evitar que o colaborador envie por email a solicitação e sim, atravé de uma tela, onde ele cadastra a sua solicitação sem faltar campos, pois o gestor deve receber essa solicitação que foi cadastrada com todos os dados preenchidos. _(N01 — Preciso saber quais são todos os campos que eu preciso enviar para o meu gestor receber a minha solicitação de férias completa.)_
- **S03** Tela das solicitações recebidas. — Como Gestor, preciso preciso saber qual é meu prazo final de cada solicitação que recebo, para não perder o prazo de resposta já que o prazo é de 10 dias a partir da data de solicitação do gestor.. _(N03 — preciso saber qual é meu prazo final de cada solicitação que recebo)_
- **S04** Dashboard gestor — Como Gestor, preciso preciso de um dashboard que liste as férias que eu preciso aprovar, as aprovadas e as mais urgentes com base na data de solicitação;, para para evitar perder prazos.. _(N07 — preciso de um dashboard que liste as férias que eu preciso aprovar, as aprovadas e as mais urgentes com base na data de solicitação;)_
- **S05** Tela das solicitaçoes de ferias do colaborador — Como Colaborador, preciso Preciso saber quando que enviei minha solicitação, o status de aprovação e quanto tempo ja se passou., para não ficar perguntando o tempo todo para o meu gestor, diminuir ansiedade e perguntas que estão ainda dentro do prazo.. _(N04 — Preciso saber quando que enviei minha solicitação, o status de aprovação e quanto tempo ja se passou.)_
- **S07** Notificação de nova solicitaçao de Ferias. — Como Gestor, preciso Preciso ser notificado de alguma forma que chegou uma nova solicitação de férias., para evitar perder prazos.. _(N06 — Preciso ser notificado de alguma forma que chegou uma nova solicitação de férias.)_
- **S09** Dashboard de Controle de processos. — Como DP, preciso preciso de um dashboard para controlar os processos de férias abertos, quais estão aguardando serem assinados, qual processo está com quem, há qto tempo., para ter o controle e não perder os prazos.. _(N09 — preciso de um dashboard para controlar os processos de férias abertos, quais estão aguardando serem assinados, qual processo está com quem, há qto tempo.)_
- **S11** Confirmação de notificação do colaborador — Como Gestor, preciso preciso receber uma notificação que a negativa que eu enviei para o colaborador foi lida e guardaria a data que foi lida para que se o colaborador reclamar que não viu, eu tenho a prova que ele leu na data x., para ter documentado os prazos que a empresa cumpriu.. _(N11 — preciso receber uma notificação que a negativa que eu enviei para o colaborador foi lida e guardaria a data que foi lida para que se o colaborador reclamar que não viu, eu tenho a prova que ele leu na data x.)_

#### Funcionalidades
- **S02** Tempo que a solicitaçao esta aberta. — Gestor vai conseguir ver as solicitações pendentes primeiro organizadas por data de solicitação (da mais antiga para a mais nova). _(N03 — preciso saber qual é meu prazo final de cada solicitação que recebo)_
- **S06** para a tela de cadastro das férias do colaborador. — Como Colaborador, preciso Preciso saber que no momento que estou solicitando as férias, qual o prazo mínimo para solicitar as férias para não enviar a aprovação sem tempo hábil do meu gestor aprovar., para evitar enviar férias com prazo vencido. _(N05 — Preciso saber que no momento que estou solicitando as férias, qual o prazo mínimo para solicitar as férias para não enviar a aprovação sem tempo hábil do meu gestor aprovar.)_
- **S08** Aviso de atendimento ao colaborador — Como DP, preciso preciso saber se o processo que chegou do gestor solicitando as férias de um colaborador já começou a ser atendido ou iniciado o atendimento por alguém do DP., para controlar quais processos estão ainda pendentes de iniciar.. _(N08 — preciso saber se o processo que chegou do gestor solicitando as férias de um colaborador já começou a ser atendido ou iniciado o atendimento por alguém do DP.)_
- **S10** Aviso de encerramento de processos. — Como DP, preciso preciso saber quais processos estão próximos de encerrar o prazo de resposta., para evitar perder prazos importantes.. _(N10 — preciso saber quais processos estão próximos de encerrar o prazo de resposta.)_

### Contexto AS-IS (não implementar)
- Resumo do processo **hoje**. **Não** recriar estas etapas como telas — construir o TO-BE.

1. Colaborador solicita as férias para o seu gestor — Colaborador (Email)
2. Enviar email para o colaborador com cópia para o DP autorizando as férias. — Gestor (Email)
3. Cadastrar no sisema de DP da Empresa — DP (Sistema de DP da empresa)
4. Chamar o colaborador para imprimir — DP (Email)
5. Imprimir o recibo de férias — DP (Sistema da empresa do DP)
6. Assinas as férias — Colaborador (Papel)
- … +2 etapas AS-IS omitidas do núcleo.

## 7. Regras

### Regras TO-BE — implementar
#### **RT01** (regra geral)

Se o gestor recusar a solicitação ele precisa indicar o motivo. Os possíveis motivos são fixos ou então, vamos abrir a opção "outros".

Motivos:
- Dados Faltantes
- Não combinou com a equipe

#### **RT02** (S01 — Tela de cadastro da solicitação de férias pelo colaborador)

Se o colaborador nao tiver falado com a equipe antes de pedir para o gestor, então, nem deve conseguir enviar o processo.

#### **RT03** (S01 — Tela de cadastro da solicitação de férias pelo colaborador)

Se o colaborador solicitar as férias dele faltando menos de quinze dias para iniciar as férias, precisamos travar (ele não pode solicitar)

#### **RT04** (S02 — Tempo que a solicitaçao esta aberta.)

Se o gestor enviar a aprovação com menos de 10 dias para o inicio das férias, o dp precisa recusar (travar e não deixar enviar)

#### **RT05** (S02 — Tempo que a solicitaçao esta aberta.)

Chamar o colaborador para imprimir com no mínimo 5 dias de antecedência do inicio de suas férias.


### Contexto AS-IS (não implementar como backlog)
- Usar só se a regra de negócio **ainda vale** e estiver refletida no TO-BE.

- **RN01** (F01 — Colaborador solicita as férias para o seu gestor) [Ok]: Se o colaborador nao tiver falado com a equipe antes de pedir para o gestor, então, nem deve conseguir enviar o processo.
- **RN02** (F01 — Colaborador solicita as férias para o seu gestor) [Ok]: Se o colaborador solicitar as férias dele faltando menos de quinze dias para iniciar as férias, precisamos travar (ele não pode solicitar)
- **RN03** (F02 — Enviar email para o colaborador com cópia para o DP autorizando as férias.) [Ok]: Se o gestor enviar a aprovação com menos de 10 dias para o inicio das férias, o dp precisa recusar (travar e não deixar enviar)
- **RN04** (F07 — Chamar o colaborador para imprimir) [Ok]: Chamar o colaborador para imprimir com no mínimo 5 dias de antecedência do inicio de suas férias.
- **RN05** (F05 — Assinas as férias) [Ok]: Chamar o colaborador para assinar as férias com até 5 dias de antecedência ao inicio das férias.

## 8. O que o sistema guarda e status

### O que o sistema precisa persistir
- data de envio
- nome
- data de saida de férias pretendida
- a qtde de dias que quer sair de férias
- se falou com a equipe sim /não antes de solicitar.

### Ciclo de status do pedido
Colaborador faz login > vê ou solicita novas férias com regras > gestor recebe e responde dentro do prazo > dp recebe a aprovação e solicita para o colaborador finalizar assinando o processo.

## 9. Arquitetura de dados (persistência)

- **Estratégia:** Supabase (ou BaaS equivalente)
- **Multi-usuário:** Sim
- **Multi-tenant:** Não — single-tenant (uma organização)
- **Precisa de login:** Sim
- **Quem provisiona o ambiente:** Dono do projeto (self-service)
- **Migrations nesta entrega:** Sim
- **Origem dos dados:** Digitação nas telas — os registros nascem quando o usuário preenche as telas deste PRD. Não inventar importação/API como fonte principal

### Multi-tenant
- **Single-tenant:** uma organização. Não inventar isolamento por cliente/empresa.

### Acesso: primeiro usuário e cadastro
- **Como nasce o 1º usuário:** Seed / script cria o 1º usuário admin
- **1º usuário é admin:** Sim
- **Tela de cadastro exposta (self-service):** Não

### Regras de bootstrap
- Criar o **primeiro usuário admin via seed/script** (ou painel do provedor) na subida do ambiente.
- Sem esse admin o sistema não fica utilizável — incluir na fase de autenticação.
- Senha real só via variável de ambiente / fluxo seguro — não no PRD.
- **Cadastro exposto = Não:** não publicar `/cadastro` aberto; novos usuários via admin/convite/SSO.
- O primeiro usuário (seed ou 1º cadastro) **nasce como admin**.

- **E-mails padrão de reset de senha (Supabase Auth):** Sim
- Manter templates padrão do Supabase para reset; configurar redirect/site URL.
- Não inventar SMTP custom na primeira fase salvo se o Must pedir.

### Consequências para a construção
- Usar **Supabase** (Postgres + Auth + APIs) ou BaaS equivalente.
- Multi-usuário e login conforme marcado abaixo.
- Migrations (SQL versionado) se marcadas nesta entrega — gerar a partir dos nomes/status.
- Segredos só em variáveis de ambiente — nunca no PRD nem commitados.
- Não detalhar cada coluna: usar “o que o sistema guarda” e o ciclo de status.

### Biblioteca de UI (decisão na Persistência)
- **Prever shadcn/ui na criação do app:** Sim — instalar/usar componentes de https://ui.shadcn.com/ (detalhes na seção 16).

### Observações
—

## 10. Integrações

Nenhuma integração externa no MVP.

## 11. UX (wireframe / histórias de tela)

### S01 — Tela de cadastro da solicitação de férias pelo colaborador
- **Personas:** Colaborador
- **Objetivo:** Cadastrar os campos que são necessários para o gestor aprovar. Campos: quem solicitou, a data de solicitação, se ele ja faltou com a sua própria equipe (verdadeiro ou falso), data de quando pretende sair de férias (data completa), qtde de dias de férias pretendidas.
- **História:** evitar que o colaborador envie por email a solicitação e sim, atravé de uma tela, onde ele cadastra a sua solicitação sem faltar campos, pois o gestor deve receber essa solicitação que foi cadastrada com todos os dados preenchidos.
- **Ação principal:** cadastrar e solicitar as férias.
- **Próximo destino:** ver o cadastro e confirmar antes de enviar. Ai ele envia após confirmar. E consegue ja visualizar o status que ficou esta solicitação por padrao inicia com status enviado para o gestor.
- **O que pode falhar:** solicitar as férias sem ter 15 dias de antecedencia para começar.
- **Pronto quando:** quando o usuario fizer o login no sistema, ver a tela de cadastro e conseguir enviar para o gestor direto pela tela, confirmar e ver status se o gestor recebeu ou não.

### S03 — Tela das solicitações recebidas.
- **Personas:** Gestor
- **Objetivo:** conseguir ver todas as solicitações.
- **História:** Como Gestor, preciso preciso saber qual é meu prazo final de cada solicitação que recebo, para não perder o prazo de resposta já que o prazo é de 10 dias a partir da data de solicitação do gestor..
- **Pronto quando:** O gestor finaliza a leitura das solciitações, e sai da tela.

### S04 — Dashboard gestor
- **Personas:** Gestor
- **Objetivo:** ter uma tela com o dashboard que ele precisa ver todos os dados mais importantes listados na necessidade
- **História:** Como Gestor, preciso preciso de um dashboard que liste as férias que eu preciso aprovar, as aprovadas e as mais urgentes com base na data de solicitação;, para para evitar perder prazos..
- **Ação principal:** é uma tela de visualização nao de cadastro.
- **Pronto quando:** O gestor da o aceite na solicitação.

### S05 — Tela das solicitaçoes de ferias do colaborador
- **Personas:** Colaborador
- **Objetivo:** ver as solicitações com status, etc.
- **História:** Como Colaborador, preciso Preciso saber quando que enviei minha solicitação, o status de aprovação e quanto tempo ja se passou., para não ficar perguntando o tempo todo para o meu gestor, diminuir ansiedade e perguntas que estão ainda dentro do prazo..
- **Ação principal:** é só uma tela de dashboard.
- **Pronto quando:** O colaborador faz consulta e finaliza a tela.

### S07 — Notificação de nova solicitaçao de Ferias.
- **Personas:** Gestor
- **Objetivo:** evitar perder prazos.
- **História:** Como Gestor, preciso Preciso ser notificado de alguma forma que chegou uma nova solicitação de férias., para evitar perder prazos..
- **Pronto quando:** O gestor recebe o aviso, faz a visualização e sai da tela.

### S09 — Dashboard de Controle de processos.
- **Personas:** DP
- **Objetivo:** ter o controle e não perder os prazos.
- **História:** Como DP, preciso preciso de um dashboard para controlar os processos de férias abertos, quais estão aguardando serem assinados, qual processo está com quem, há qto tempo., para ter o controle e não perder os prazos..
- **Pronto quando:** O DP sai da tela, finaliza o processo e confirma.

### S11 — Confirmação de notificação do colaborador
- **Personas:** Gestor
- **Objetivo:** ter documentado os prazos que a empresa cumpriu.
- **História:** Como Gestor, preciso preciso receber uma notificação que a negativa que eu enviei para o colaborador foi lida e guardaria a data que foi lida para que se o colaborador reclamar que não viu, eu tenho a prova que ele leu na data x., para ter documentado os prazos que a empresa cumpriu..
- **Pronto quando:** O colaborador leu a mensagem, e deu aceite para o gestor.


## 12. Restrições / não-objetivos

a equipe do colaborador não precisa entrar no sistema para aprovar. DP não precisa imprimir os pedidos de férias dentro deste sistema que vamos desenvolver pois o DP tem o seu próprio sistema de controle de pagamento de férias. Aqui ele só vai indicar qual é o status.

- **Não implementar o fluxo AS-IS** — construir o TO-BE das seções 6–11 e 13.

## 13. Critérios de aceite

Só entram peças com **pronto quando** cadastrado. Este é o contrato de aceite — não inventar critério para o que não estiver aqui.

### S01 — Tela de cadastro da solicitação de férias pelo colaborador
- **Necessidade:** N01
- **Pronto quando:** quando o usuario fizer o login no sistema, ver a tela de cadastro e conseguir enviar para o gestor direto pela tela, confirmar e ver status se o gestor recebeu ou não.

### S02 — Tempo que a solicitaçao esta aberta.
- **Necessidade:** N03
- **Pronto quando:** Gestor abre o sistema e consegue ver as solicitações.

### S03 — Tela das solicitações recebidas.
- **Necessidade:** N03
- **Pronto quando:** O gestor finaliza a leitura das solciitações, e sai da tela.

### S04 — Dashboard gestor
- **Necessidade:** N07
- **Pronto quando:** O gestor da o aceite na solicitação.

### S05 — Tela das solicitaçoes de ferias do colaborador
- **Necessidade:** N04
- **Pronto quando:** O colaborador faz consulta e finaliza a tela.

### S06 — para a tela de cadastro das férias do colaborador.
- **Necessidade:** N05
- **Pronto quando:** O colaborador finaliza a consulta.

### S07 — Notificação de nova solicitaçao de Ferias.
- **Necessidade:** N06
- **Pronto quando:** O gestor recebe o aviso, faz a visualização e sai da tela.

### S08 — Aviso de atendimento ao colaborador
- **Necessidade:** N08
- **Pronto quando:** O DP recebe o aviso e finaliza a tela.

### S09 — Dashboard de Controle de processos.
- **Necessidade:** N09
- **Pronto quando:** O DP sai da tela, finaliza o processo e confirma.

### S10 — Aviso de encerramento de processos.
- **Necessidade:** N10
- **Pronto quando:** O DP recebe o aviso, e da aceite na tela.

### S11 — Confirmação de notificação do colaborador
- **Necessidade:** N11
- **Pronto quando:** O colaborador leu a mensagem, e deu aceite para o gestor.

### Regras gerais
- **RT01:** Quando seleciona o tipo de recusa no momento que o gestor faz a recusa.

## 14. Riscos

### Riscos observados no AS-IS (processo de hoje — não recriar)
Para contextualizar: o AS-IS mapeou os handoffs e atritos abaixo. São falhas e dores do processo **hoje**. O produto (TO-BE, seções 6–11) deve resolvê-los — não copiar estas passagens e dores como se fossem o fluxo do sistema.

#### Handoffs observados no AS-IS
- **Handoff H01** (Colaborador → Gestor): risco alto; falha típica: o colaborador esqueceu de colocar a data que quer sair e a qtde de dias.
- **Handoff H02** (Gestor → DP): risco alto; falha típica: O dp não se atentar que chegou o e-mail pois tem a caixa sempre lotada, ou troca de funcionarios utilizando a mesma caixa de e-mail do mesmo dp.
- **Handoff H03** (DP → Colaborador): risco medio; falha típica: O dp atrasar ou o colaborador demorar para assinar.
- **Handoff H04** (Gestor → Colaborador): risco alto; falha típica: o colaborador nao responder que recebeu a negativa.

#### Atritos observados no AS-IS
- **Atrito AT01:** O colaborador esquece de colocar a data completa que vai sair e retornar de férias. Ou falta a quantidade de dias que ele vai sair de férias. (impacto alto)
- **Atrito AT04:** O colaborador precisa solicitar com pelo menos 15 dias de antecedencia as férias. (impacto alto)
- **Atrito AT06:** o email do DP é administrado por mais de um colaborador e fica perdido no proprio email de quem recebeu e se ja fez de fato a solicitação. Falta de status claro. (impacto alto)

### Riscos do produto (TO-BE)
O que ainda pode falhar no sistema novo — tratar nos critérios de aceite (seção 13).

- **S01 — Tela de cadastro da solicitação de férias pelo colaborador:** solicitar as férias sem ter 15 dias de antecedencia para começar.

## 15. Comportamento esperado da IA na solução

—

## 16. Como construir (instruções para a IA)

- **Modo escolhido:** Gerar com base no template padrão

- Não invente requisitos fora deste PRD. Implemente só a **fase indicada** no prompt.

### Persistência (respeitar a seção 9)
- **Persistência (obrigatório respeitar):** Supabase (ou BaaS equivalente).
- **Origem dos dados:** Digitação nas telas — os registros nascem quando o usuário preenche as telas deste PRD. Não inventar importação/API como fonte principal. Detalhe na seção 9.
- Multi-usuário: Sim; multi-tenant: Não — single-tenant (uma organização); login: Sim.
- Quem provisiona: Dono do projeto (self-service); migrations nesta entrega: Sim.
- Single-tenant: não inventar modelo multi-empresa.
- **1º usuário:** Seed / script cria o 1º usuário admin; admin: Sim; cadastro exposto: Não.
- Sem bootstrap de acesso definido, não entregar Auth pela metade: implementar o caminho escolhido (seed/convite/SSO) ou perguntar.
- **E-mails padrão de reset de senha (Supabase):** Sim.
- Se migrations = Sim: gerar migrations iniciais a partir dos nomes de “o que o sistema guarda” e do ciclo de status; não inventar colunas fora disso sem perguntar.
- Configurar Auth conforme a seção 9; secrets só em env.
- Manter e-mails/templates padrão de reset do Supabase Auth; configurar redirect URL.

### UI: shadcn/ui (Sim — decisão na Persistência)

- O template mestre já traz shadcn/ui em `components/ui/`. **Reutilize** — não recrie biblioteca nem reinstale do zero.
- Componentes faltantes: adicionar com `npx shadcn@latest add <nome>` conforme [ui.shadcn.com](https://ui.shadcn.com/).
- Telas do MVP: Button, Input, Label, Dialog, Table, Select, Tabs, Toast/Sonner do template.

### Caminho: adaptar o template padrão (template mestre)

Partir do **zip oficial** (`template-mestre`) aberto na IDE, junto com este PRD (ou só a fase SDD indicada).
Use o planejador da disciplina só como referência de adaptação — não copiar código cego.

#### O que o template já entrega (não reinventar)
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (base-nova), Recharts, Motion, next-themes.
- **Shell pronto:** `components/layout/app-shell.tsx` — sidebar, drawer mobile, header, preset de aparência.
- **Providers:** tema, paleta, densidade, zoom, sidebar, raio, sombra, conjunto de ícones (`components/providers/`).
- **UI reutilizável:** `components/ui/` (Button, Input, DataTable, CrudPage, Dialog, Tabs, Charts, Toast, etc.).
- **Showcase de exemplo:** páginas Componentes / Cores / Gráficos / CRUD em `components/pages/` — são demos, não o produto.
- **Navegação:** `lib/nav.ts` (`NAV_SECTIONS` / `NAV_ITEMS`) — é o menu lateral atual.
- **Preset de aparência:** `lib/preset.ts` + painel `PresetPanel` (opcional manter para admin/demo).

#### Como adaptar
1. Abrir o zip do template e rodar `npm install` / `pnpm install` + `npm run dev`.
2. Trocar o menu em `lib/nav.ts`: remover showcase do usuário final; criar itens do produto (telas deste PRD).
3. Ocultar ou isolar o showcase (Componentes, Cores, Gráficos, CRUD demo).
4. Manter AppShell e providers — não recriar sidebar, dark mode nem biblioteca de componentes.
5. Substituir o conteúdo das views pelas telas do MVP e ligá-las no roteamento do shell.
6. Reutilizar DataTable/CrudPage, Input/Select/Dialog, Toast.
7. Domínio do produto em módulo próprio (ex.: `lib/domain/`), separado do showcase.
8. Persistência: seguir a **seção 9**. Não criar banco se a estratégia for navegador/arquivo/rede/sem persistência.
9. Implementar **apenas a fase indicada** no prompt. Não implementar o PRD inteiro de uma vez.
10. Se faltar regra, tela ou integração no PRD, pergunte — não invente campo de banco nem escopo OUT.
11. Não implementar o AS-IS; fonte de verdade = TO-BE (seções 6–7, 11, 13) + persistência (seção 9).