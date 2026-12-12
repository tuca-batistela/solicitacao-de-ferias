# Solicitação de Férias

Eu quero substituir o processo atual por email por um sistema onde o gestor o colaborador e o Dp possam entrar e administrar os pedidos de férias. Começando pelo colaborador solicitando, passando pelo gestor aprovando ou não, e para o DP finalizar o processo.

## Como trabalhar neste projeto

1. Antes de começar, leia docs/PRD.md e docs/fases.md.
2. Trabalhe apenas na primeira fase não concluída de docs/fases.md.
   Nunca avance para a próxima fase por conta própria.
3. Se a fase ainda não tem spec em docs/specs/, escreva a spec primeiro
   e pare para validação antes de implementar.
4. Ao terminar uma fase, marque como [x] em docs/fases.md e anote
   em uma linha o que foi entregue e o que ficou pendente.
5. Pare e aguarde validação.

## Restrições

- Não invente requisitos que não estejam no PRD.
- Não construa o que está listado como fora de escopo (seção 4 do PRD).
- Cada solução Must tem um "está pronto quando" — confira antes de marcar.

## Stack

Adapte o template Next.js fornecido. Reutilize o AppShell e os componentes de UI existentes. Oculte as telas de demonstração. Não recrie o projeto do zero.

## Dados

Os dados vivem em: Supabase (ou BaaS equivalente).
Não proponha outro banco nem outra estratégia de armazenamento.

## Acesso

Primeiro usuário/admin: Seed / script cria o 1º usuário admin.
Não abrir cadastro público. Não transformar em SaaS multi-tenant.
