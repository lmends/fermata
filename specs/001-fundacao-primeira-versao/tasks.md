# Tasks: Primeira versão publicada do site da Fermata Pizzaria

**Input**: `specs/001-fundacao-primeira-versao/` (plan.md, spec.md, research.md, data-model.md, contracts/)
**Format**: `[ID] [P?] [Story] Descrição com caminho`. `[P]` = pode rodar em paralelo.

## Phase 1: Setup

- [x] T001 Criar `package.json`, `astro.config.mjs` (lendo `SITE_URL`/`BASE_PATH`), `tsconfig.json`; instalar astro, sharp, fontes
- [x] T002 [P] `scripts/prepare-images.mjs`: recortar logo, fatia (hero), derramando (brinde), massa (fermentação) e OG de `docs/refs/` para `src/assets/` e `public/og.jpg`
- [x] T003 [P] `.github/workflows/deploy.yml` (build + deploy Pages) e `public/robots.txt`, `public/favicon.svg`

## Phase 2: Foundation (bloqueia as histórias)

- [x] T004 `src/data/contato.ts` e `src/data/cardapio.ts` com o conteúdo de referência (sem preços)
- [x] T005 `src/lib/whatsapp.ts` (links padrão, por sabor, combo) conforme `contracts/whatsapp-links.md`
- [x] T006 [P] Testes unitários `tests/unit/whatsapp.test.ts` e `tests/unit/cardapio.test.ts` (mensagem exata, ids únicos, sem `R$`)
- [x] T007 [P] `src/styles/tokens.css` (cores OKLCH, tipografia, espaços) e `base.css` (reset, foco, seleção, tipografia)
- [x] T008 `src/layouts/Base.astro` (lang pt-BR, metadados, OG, fontes) e `src/pages/index.astro` vazio montado
- [x] T009 [P] Componentes gráficos: `Xadrez.astro` (faixa) e `SimboloFermata.astro` (SVG autoral)

## Phase 3: US1 Pedir em 2 toques (P1) 🎯 MVP

- [x] T010 `Header.astro` (logo + CTA) e `Hero.astro` (título, subtítulo, CTA, fatia com `fetchpriority="high"`)
- [x] T011 `CtaFlutuante.astro` (mobile, aparece após o hero; sem JS sempre visível discreto)
- [x] T012 Verificar links do WhatsApp no HTML gerado (script `check-build`)

## Phase 4: US2 Cardápio (P2)

- [x] T013 `Cardapio.astro`: grupos Salgadas, Doce, Combo e Bebidas; botão "Pedir esta" por item; zero preços
- [x] T014 `ComoPedir.astro` e `Contato.astro` (funcionamento via Instagram/WhatsApp, cidade) e `Footer.astro`

## Phase 5: US3 Identidade e movimento (P2)

- [x] T015 `Fermentacao.astro` com brinde (massa que cresce em scroll-driven, estágios sem prometer horas)
- [x] T016 `src/styles/motion.css`: entradas por `view()`, parallax leve do hero, `@supports` + reduced-motion
- [x] T017 Acabamento visual: espaçamento, tipografia, estados hover/focus/active, seleção de texto, responsivo 320–1440 px

## Phase 6: US4 Publicação (P1)

- [x] T018 `scripts/check-build.mjs` (sem `R$`, links `wa.me` válidos, caminhos com `base`) integrado ao `npm run build`
- [x] T019 Build em `BASE_PATH=/fermata-pizzaria` e verificação de imagens/fontes/âncoras
- [x] T020 `README.md` com como rodar, editar cardápio e publicar no GitHub Pages

## Phase 7: Polish

- [x] T021 Capturas de tela mobile/desktop e revisão contra craft-floor (contraste, motion, estados)
- [x] T022 Lighthouse mobile e correções de performance/acessibilidade
- [x] T023 Atualizar PRD/roadmap, marcar tasks e commits por fase

## Dependências
Setup → Foundation → US1 → US2 → US3 → US4 → Polish. T002/T003, T006/T007/T009 paralelizáveis.

## Estado
Concluído em 2026-12-19. Lighthouse mobile: 100/100/100/100 (LCP 1,2 s, CLS 0). Build em subcaminho verificado.
