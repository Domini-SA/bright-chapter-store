# Bright Chapter Store — site (The First Free Year)

Site de venda de **The First Free Year** (brightchapterstore.com): guia de 96 páginas + planner imprimível de 92
páginas, em PDF, para os doze meses depois de parar de trabalhar. Direção visual **A — Mapa do Ano** (aprovada em
2026-11-09 no 05/09): petróleo chapado com malha branca fina, damasco nos dias preenchidos e no botão, tinta só sobre
damasco e branco. Mesmo molde e stack do `ebook-elevate-HQ` / `motor-page`. Fonte do design: `figma/` (capa, 01–05,
**06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5216
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5217)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera a amostra de abril (precisa de fpdf2)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Platypi** 500/600, romano e itálico, em títulos, meses e preço; **Wix Madefor Text** 400/600/700 no
corpo, a partir de 18 px). Importar o CSS das fontes sem `.css` (`@fontsource/platypi/latin-600`).

## Telas

| Rota                           | Tela do Figma (06)                       | Estados                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | Home desktop 1440 / mobile 390 / rolando | herói = parede do ano (título jan–mar, oferta em abril, foto mai–ago, dias de exemplo set–dez, régua de anos) · the year (para quem é, em 12 meses) · what's inside (régua das 96 páginas + peças do planner) · the week (folha semanal) · free sample (abril) · buy (preço + régua de 14 dias) · FAQ. Mobile: 2 meses por linha, Menu, barra fixa |
| `/checkout`                    | Checkout 2thx — 7 estados                | inicial · processando ("One moment…") · recusado (`?payment=declined`) · falha de rede ("Try again" + "Check my library first") · sucesso = `/thanks`                                                                                                                                                                                              |
| `/thanks`                      | /thanks desktop / mobile                 | `?ref=` → "Your first free year starts here." + foto + dois downloads · sem `ref` → "No order on this page."                                                                                                                                                                                                                                       |
| `/access`                      | /access + Biblioteca                     | sem sessão (e-mail, link de 24 h) · link enviado · link expirado · biblioteca · arquivos sendo preparados (`?files=preparing`) · download falhou (`?download=fail`)                                                                                                                                                                                |
| `/refunds` `/privacy` `/terms` | sitemap 04                               | folha branca                                                                                                                                                                                                                                                                                                                                       |
| qualquer outra                 | 404                                      | "This page isn't on the calendar." com "February 30 · 404", sugestão de endereço, `noindex`                                                                                                                                                                                                                                                        |

URLs de demonstração: `/access?token=demo`, `?token=expired`, `?files=preparing`, `?download=fail`,
`/thanks?ref=BC-DEMO`, `/checkout?payment=declined`, `/refund` (404 com sugestão).

## Onde mexer

- Texto, entradas de exemplo, partes do guia, folha semanal e abril: `src/shared/content.ts`.
- Tokens: `src/styles.css` (`@theme` do 07; utilitários `display`, `month`, `label`, `day-grid`).
- Assinaturas: `Year.tsx` (Day entry, linha da malha, Year ruler, Price tag); seções em `src/features/home/sections/`.

## Motion (07)

- Herói: depois de 300 ms os blocos damasco se preenchem mês a mês, da esquerda para a direita, 117 ms por mês (1,4 s
  no total), easing out. O preenchimento é `clip-path` (o texto não estica). A foto entra num corte seco de 240 ms.
- Seções: a linha da malha se desenha da esquerda para a direita em 400 ms; textos sobem 12 px. Barras de "the year",
  dias da folha semanal e de abril se preenchem ao entrar na tela; a régua do guia e a do reembolso também.
- Botão: hover em 120 ms escurece o damasco, sem escala. Sem parallax, glow ou objeto girando.
- Reduced-motion: tudo já preenchido, foto visível, malha desenhada, réguas completas.

## Conteúdo fictício e provisório

- **Foto do planner PROVISÓRIA** (gerada por IA no Figma, 09): `public/img/planner-provisional*.jpg`, recortada da capa.
  Trocar pela foto real do planner impresso antes de publicar.
- `FICTÍCIO` em `content.ts`: produto, preço **US$34**, contagens de 96 e 92 páginas, reembolso de 14 dias,
  `help@brightchapterstore.com`, textos legais e as respostas do FAQ que o 06 deixou fechadas.
- Amostra `public/samples/the-first-free-year-april.pdf` gerada por script (modelo).
- No `/thanks`, os dois botões de download apontam para a amostra até o servidor entregar os PDFs assinados.

## Pagamento

Dominipay / Stripe Connect, copiado do gta-vi: `POST /api/checkout` com `{ product: 'first-free-year', ref }` (ref
`BC-AAMM-NNNN`), preço em `PRICES` de `server/checkout.mjs` (o teste `calendar.test.ts` confere com `PRICE_VALUE`).
Testado contra API falsa local: redirect com US$34, preço adulterado ignorado, produto inválido recusado, 503 sem
credenciais.

## Diferenças conscientes em relação ao Figma

- O 08 fala em Astro; o site segue o molde React.
- Checkout: os campos de cartão do 06 são da página hospedada da 2thx; aqui fica o resumo e o botão Pay.
- Em telas mais largas que 1440 a malha continua de borda a borda (o 06 só desenha o frame de 1440).
