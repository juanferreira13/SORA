# SORA — Estúdio Digital

Site institucional da SORA, construído com [Next.js](https://nextjs.org) (App Router) e TypeScript.

## Estrutura

- `app/layout.tsx` — layout raiz, metadados, fontes e favicon.
- `app/page.tsx` — conteúdo e marcação da página inicial.
- `app/globals.css` — estilos globais do site.
- `components/SiteBehavior.tsx` — interações do cliente (menu, revelação ao rolar, progresso, cursor).
- `public/assets/` — assets estáticos (servidos em `/assets/...`).
- `sora-render/` — projeto separado de renderização de vídeo (Remotion), não faz parte do site.

## Desenvolvimento local

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Build e produção

```bash
npm run build
npm run start
```

Verificação de tipos: `npm run typecheck`.

## Publicação

Projeto Vercel: https://sora-juanf4.vercel.app

Os cards de portfólio são apresentações conceituais, exceto NordGas, identificado como protótipo. Substitua-os por capturas reais quando os arquivos aprovados estiverem disponíveis.
