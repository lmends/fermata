# Implementation Plan: Primeira versão publicada do site da Fermata Pizzaria

**Branch**: `001-fundacao-primeira-versao` | **Date**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

## Summary

Site de uma página, estático, em Astro, com CSS moderno puro (scroll-driven animations, View Transitions onde fizer sentido, `@supports` + reduced-motion). Cardápio e textos vêm de arquivos de dados em `src/data/`. Todo botão de pedido é um link `wa.me` gerado de um único módulo. Publicação por GitHub Actions no GitHub Pages, com `site`/`base` lidos de variáveis para funcionar em subcaminho agora e em domínio próprio depois.

## Technical Context

**Language/Version**: TypeScript (mínimo) + Astro 7 (estático), Node ≥ 22.23 (ambiente: Node 24)

**Primary Dependencies**: `astro`, `sharp` (otimização de imagem, build), `@fontsource/gloock`, `@fontsource-variable/hanken-grotesk` (fontes auto-hospedadas). Sem framework de UI, sem biblioteca de animação.

**Storage**: arquivos TypeScript/JSON em `src/data/` (cardápio, contato, mensagens). Sem banco.

**Testing**: `astro check` (tipos), testes unitários com `node:test` para o gerador de links WhatsApp e o filtro "sem preços" no cardápio; verificação de build (HTML gerado) por script; Lighthouse CI local e checagem visual por captura de tela.

**Target Platform**: navegadores modernos em celular (prioridade) e desktop; progressive enhancement para recursos novos.

**Project Type**: site estático de uma página.

**Performance Goals**: LCP < 2,0 s em 4G, CLS < 0,05, INP < 200 ms; Lighthouse mobile ≥ 95/100/100/100.

**Constraints**: GitHub Pages (sem headers, subcaminho `base`), sem cookies, sem preços no site, movimento respeita `prefers-reduced-motion`, JS de cliente < 30 KB gz (alvo: < 3 KB).

**Scale/Scope**: 1 página, ~9 sabores, 1 combo, 2 bebidas, ~8 seções.

## Constitution Check

| Princípio | Situação |
|---|---|
| I. WhatsApp-first, sem formulário | OK: apenas links `wa.me`; sem form (FR-002) |
| II. Conteúdo verdadeiro | OK: só dados do cardápio e posts; sem horário/endereço/preço; placeholders marcados |
| III. Movimento acessível | OK: CSS nativo, `@supports`, `prefers-reduced-motion`, sem animação infinita sem pausa |
| IV. Performance | OK: Astro estático, imagens AVIF/WebP, fonte auto-hospedada com `font-display: swap`, JS mínimo |
| V. Modern Web Guidance | Aplicado: `scroll-entry-exit-effects`, `motion`, `optimize-image-priority` consultados (ver research.md) |
| VI. Impeccable | Aplicado com ressalva: marca já fixa o visual (pin), sem sorteio de direção; revisão final pelo checklist craft-floor |
| VII. Simplicidade | OK: poucas dependências, dados em arquivo |

Pós-design: sem violações. Complexity Tracking vazio.

## Direction (dev-only, não publicar)

- **THESIS**: "Fermata" é a pausa na música. A página faz o visitante sentir o tempo da massa descansando e, ainda assim, pedir em um toque. Recusa o cardápio-de-delivery genérico.
- **OWN-WORLD**: verde-escuro dominante (drenched), dourado como linha e acento, creme de farinha como papel; faixa xadrez verde/creme da embalagem; símbolo de fermata (arco com ponto) desenhado em SVG; títulos em serifada de contraste (Gloock), texto em grotesca humanista (Hanken Grotesk).
- **STORY**: entende que é pizza de longa fermentação em delivery → vê os sabores → pede no WhatsApp.
- **FIRST VIEWPORT**: hero verde com título grande, subtítulo, botão dourado "Pedir no WhatsApp" e a fatia com brigadeiro como imagem principal; faixa xadrez na base.
- **FORM**: página de apresentação de marca artesanal; assinatura = massa que cresce conforme a rolagem (scroll-driven) na seção de fermentação.
- **FINISH**: revisão contra craft-floor antes de entregar.
- Decisão registrada: **pin** pela identidade existente do dono (PRODUCT.md, Brand Commitments); sem concept-seed/decision page porque o usuário estava ausente e a marca já define o mundo visual.

## Project Structure

### Documentation (this feature)

```text
specs/001-fundacao-primeira-versao/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── whatsapp-links.md
└── tasks.md
```

### Source Code (repository root)

```text
package.json
astro.config.mjs
tsconfig.json
.github/workflows/deploy.yml
public/
├── favicon.svg
├── robots.txt
└── og.jpg
src/
├── assets/            # imagens recortadas de docs/refs (provisórias)
├── data/
│   ├── contato.ts     # telefone, instagram, cidade, mensagem padrão
│   └── cardapio.ts    # sabores, combo, bebidas, brinde
├── lib/
│   └── whatsapp.ts    # geração dos links wa.me
├── components/        # Header, Hero, Fermentacao, Cardapio, ComoPedir, Contato, Footer, CtaFlutuante, Xadrez, SimboloFermata
├── layouts/Base.astro
├── pages/index.astro
└── styles/            # tokens.css, base.css, motion.css
scripts/
├── prepare-images.mjs # recortes dos prints em src/assets
└── check-build.mjs    # verifica dist (sem preço, links, base)
tests/
└── unit/ (whatsapp.test.ts, cardapio.test.ts)
```

**Structure Decision**: projeto Astro único na raiz, dados separados de apresentação (FR-010). Componentes `.astro` sem hidratação; um script inline mínimo para o botão flutuante.
