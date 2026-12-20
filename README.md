# Solicitação de Férias

Sistema para o colaborador pedir férias, o gestor aprovar ou recusar, e o DP finalizar o processo. Substitui o pedido por e-mail. A equipe do colaborador não entra no sistema. O DP não imprime o recibo aqui: só indica o status.

## O que cada papel faz

- **Colaborador** — solicita férias em `/solicitar` e acompanha em `/minhas-solicitacoes`. O envio exige conversa com a equipe e pelo menos 15 dias de antecedência. Depois de uma recusa, lê o motivo e dá aceite.
- **Gestor** — vê o aviso de solicitação nova, a lista em `/recebidas` com o prazo de 10 dias, e o painel em `/painel`. Aceita ou recusa. Na recusa, o motivo é obrigatório: Dados faltantes, Não combinou com a equipe, ou Outros. Vê a data em que a negativa foi lida.
- **DP** — vê os processos em `/processos` e os avisos em `/avisos-dp`. Inicia o atendimento, chama para assinar e encerra. Não segue aprovação que chegou com menos de 10 dias para a saída. O chamado para assinar exige 5 dias ou mais de antecedência.
- **Admin** — entra pelo usuário criado no seed. Não há cadastro público.

## Pré-requisitos

- Node.js 20+
- Projeto Supabase com as migrations desta pasta aplicadas, na ordem do nome do arquivo

## Configuração

1. Copie `.env.example` para `.env` e preencha a URL, a chave anônima, a service role e os e-mails e senhas do seed.
2. No Supabase Auth:
   - Site URL: `http://localhost:3000`
   - Redirect URL: `http://localhost:3000/auth/callback`
   - Cadastro público desligado
3. Aplique os arquivos de `supabase/migrations/` no SQL Editor, do mais antigo para o mais novo.
4. Crie os usuários:

```bash
npm install
npm run seed:usuarios
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run seed:usuarios` | Cria ou atualiza admin, colaborador, gestor e DP |
| `npm run verificar:solicitacao` | Confere se uma solicitação de prova persiste no Supabase |

Segredos ficam só no `.env`. Não commitar esse arquivo.
