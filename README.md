# Axion Site Base

Site institucional da Axion Engenharia Estratégica, construído com TanStack Start, React, Vite, Tailwind CSS v4 e Supabase.

## Visao geral

O projeto apresenta uma landing page institucional voltada para engenharia e montagem industrial. A home destaca:

- problema operacional causado por processos desconectados
- impacto disso em produtividade, custos e previsibilidade
- proposta da Axion em duas etapas
- beneficios, metodologia, valores e contato

## Stack

- React 19
- TanStack Start / TanStack Router
- Vite 8
- Tailwind CSS 4
- Supabase
- Nitro para build SSR

## Requisitos

- Node.js 20+ ou Bun 1.3+
- Variaveis de ambiente do Supabase configuradas

## Variaveis de ambiente

O projeto espera as seguintes variaveis:

- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` somente para rotas/operacoes server-side
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

O arquivo local `env` da raiz foi usado como base durante o desenvolvimento.

## Scripts

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera o build de producao e SSR
- `npm run preview` - serve o build gerado
- `npm run lint` - executa ESLint
- `npm run format` - aplica Prettier

## Como rodar

```bash
npm install
npm run dev
```

Se preferir Bun:

```bash
bun install
bun run dev
```

## Build

```bash
npm run build
```

O build gera a saida client e SSR via Nitro, com preset Cloudflare module.

## Estrutura principal

- `src/routes/__root.tsx` - shell global da aplicacao
- `src/routes/index.tsx` - pagina inicial da landing page
- `src/server.ts` - entry server para SSR
- `src/styles.css` - estilos globais e tema visual
- `src/integrations/supabase/` - clientes e middleware do Supabase
- `src/lib/` - utilitarios gerais e tratamento de erros

## Observacoes

- O layout foi pensado para preservar a identidade visual da Axion, com tipografia forte, contraste industrial e blocos de conteudo de alta leitura.
- O projeto nao depende mais dos pacotes `@lovable.dev/*` no caminho principal de execucao.
- O arquivo `bun.lock` foi regenerado para refletir o estado atual sem referencias Lovable.

## Deploy

O build foi validado localmente com sucesso. Para deploy, use a saida gerada em `.output` e ajuste apenas as variaveis de ambiente do Supabase no destino final.