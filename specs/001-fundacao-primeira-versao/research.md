# Research: 001 primeira versão

## Decisões

**Framework**: Astro 7 estático. Rationale: HTML puro por padrão, otimização de imagem integrada (`astro:assets` + sharp), `base`/`site` para GitHub Pages, dados tipados. Alternativas: HTML sem build (descartado: imagens responsivas e dados à mão), Next/Vite+React (JS desnecessário).

**Hospedagem**: GitHub Pages via Actions (`withastro/action` + `actions/deploy-pages`). `site` e `base` vêm de `SITE_URL` e `BASE_PATH` (padrão `/`). Rationale: o mesmo código serve em subcaminho agora e domínio próprio depois (FR-012). Em Pages não há headers; nenhuma exigência desta feature depende deles. Alternativa: Cloudflare/Netlify (fora da decisão do usuário).

**Links no código**: todo caminho interno passa por helper que prefixa `import.meta.env.BASE_URL`; âncoras (`#cardapio`) são relativas ao documento e independem do `base`.

**Movimento (modern-web-guidance)**:
- `scroll-entry-exit-effects`: `animation-timeline: view()` + `animation-range: entry`, dentro de `@supports ((animation-timeline: view()) and (animation-range: entry))` e `@media (prefers-reduced-motion: no-preference)`. Apenas `transform`/`opacity`. Decorativo: **sem fallback JS** (progressive enhancement), conteúdo sempre visível por padrão (estado padrão = final).
- `motion`: nada de `animation-duration: 0.01ms` global; reduzir caso a caso; sem animação infinita sem controle de pausa (o marquee, se existir, é CSS puro e não roda sob reduced-motion; decidido **não** incluir marquee na v1).
- Massa que cresce: `animation-timeline: view()` no elemento da seção, animando `scale` de um SVG de massa; fora de suporte vira massa já "crescida" estática.
- `optimize-image-priority`: imagem do hero com `fetchpriority="high"`, sem `loading="lazy"`; demais imagens `loading="lazy"` e `decoding="async"`, com `width/height` para evitar CLS.

**Fontes**: Gloock (títulos, serifada de contraste que ecoa o "FERMATA" do logo) e Hanken Grotesk variável (texto). Auto-hospedadas via Fontsource, apenas subset `latin`/`latin-ext` necessário para português. Não estão na lista de faces genéricas do Impeccable.

**Cores (estimadas do print, validar com o dono)**: verde-escuro ≈ `oklch(0.30 0.06 155)`, dourado ≈ `oklch(0.78 0.12 85)`, creme ≈ `oklch(0.95 0.025 90)`, tinta ≈ `oklch(0.20 0.03 155)`. Contraste conferido por script no build de teste (≥ 4,5:1 para texto).

**Imagens**: as únicas disponíveis são prints do Instagram em baixa resolução (logo ~200 px, fatia ~800 px). Recortadas por script (`sharp`) e usadas como **provisórias**; o hero usa a fatia com brigadeiro (maior resolução). O logo entra pequeno (≤ 96 px) no header; versão vetorial será pedida ao dono. Nunca usar foto de banco de imagens.

**WhatsApp**: `https://wa.me/5532984015105?text=<encodeURIComponent(msg)>`. Abre app ou WhatsApp Web; funciona sem JS (links são `<a href>` gerados no build).

**Sem preços**: o tipo `Sabor` não tem campo de preço; um teste e o script `check-build` falham se o HTML contiver `R$`.

**Testes**: `node:test` com TypeScript via `--experimental-strip-types` (Node 24) para evitar nova dependência de teste.

**Pendências de conteúdo** (não bloqueiam): cardápio completo, regra do brinde, horários, tamanho (35 cm/8 fatias), cores exatas, logo vetorial, domínio.
