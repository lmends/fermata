# Fermata Pizzaria Constitution

## Core Principles

### I. WhatsApp-First, Sem Atrito (NON-NEGOTIABLE)
O único objetivo de conversão é abrir o WhatsApp da pizzaria com mensagem pré-preenchida (`https://wa.me/5532984015105?text=...`, texto codificado). Não há formulário, carrinho, login, pagamento nem coleta de dados pessoais no site. Todo CTA chega ao pedido em no máximo 2 toques.

### II. Conteúdo Verdadeiro
Preços, sabores, horários, processo de fermentação e depoimentos só entram no site se vierem do dono ou de fonte verificada. Nada de dado inventado; lacunas ficam como placeholders visíveis e marcados `[CONFIRMAR]` até serem resolvidas. Fotos e marcas só com autorização.

### III. Movimento com Propósito e Acessível
Animações guiam ou dão vida; nunca bloqueiam o pedido. Animar apenas `transform`/`opacity` sempre que possível, preferir recursos nativos (CSS scroll-driven animations, View Transitions), e respeitar `prefers-reduced-motion`. Progressive enhancement: sem suporte ao recurso, a página continua completa.

### IV. Performance como Requisito
Mobile-first. Metas: LCP < 2,0 s em 4G, CLS < 0,05, INP < 200 ms, JS mínimo (alvo < 30 KB gz), imagens AVIF/WebP responsivas, vídeo com poster e lazy-load. Regressão de performance bloqueia a entrega da feature.

### V. Modern Web Guidance Primeiro
Antes de implementar HTML/CSS/JS de cliente (animação, formulários nativos de UI, imagens, acessibilidade, performance), consultar a skill `modern-web-guidance` (`search` → `retrieve`) e preferir a API de plataforma atual a bibliotecas.

### VI. Design com Impeccable
Toda UI parte do contexto em `PRODUCT.md` (e `DESIGN.md` quando existir) e passa por revisão Impeccable (critique/polish/audit) antes de ser considerada pronta. Evitar visual genérico.

### VII. Simplicidade e Manutenção pelo Dono
Cardápio e horários vivem em arquivos de dados (`src/data/*.json`); mudar conteúdo não exige mexer em layout. Poucas dependências; cada uma justificada no plan.

## Restrições Técnicas e de Conformidade

- Stack: Astro (estático) + CSS moderno; TypeScript apenas para lógica mínima (status aberto/fechado, links WhatsApp, eventos).
- Hospedagem v1: GitHub Pages via GitHub Actions. Considerar `base` do Astro enquanto em `usuario.github.io/<repo>`. Sem headers HTTP customizados; usar `<meta>` quando aplicável.
- SEO: HTML semântico, metadados, Open Graph, JSON-LD `LocalBusiness`/`Restaurant`, `sitemap.xml`, `robots.txt` e `llms.txt` publicados na raiz **do domínio próprio** (sem ganho de SEO real em subcaminho).
- Privacidade (LGPD): sem cookies de rastreio; analytics sem cookie; sem formulário.
- Acessibilidade: WCAG 2.2 AA, alvos de toque ≥ 44 px, foco visível, contraste adequado.
- Repositório pode ser público: nunca versionar segredos ou dados privados do dono.

## Fluxo de Desenvolvimento

- Spec-kit: cada feature segue `specify → clarify → plan → tasks → analyze → implement`, em branch `NNN-nome` (roadmap em `docs/PRD.md` §11).
- Commits convencionais (`feat:`, `fix:`, `docs:`, `chore:`), em português ou inglês de forma consistente; uma versão por feature concluída.
- Antes de concluir feature: Lighthouse mobile (Perf ≥ 95, A11y 100, SEO 100, BP 100), teste em celular real e checagem com reduced-motion ativo.
- O PRD (`docs/PRD.md`) é a fonte de requisitos de produto; mudanças de escopo atualizam o PRD no mesmo PR.

## Governance

Esta constituição prevalece sobre outras práticas do projeto. Emendas exigem registro da mudança, motivo e atualização da versão abaixo. Complexidade adicional (nova dependência, JS extra, novo serviço) deve ser justificada no `plan.md`. Revisões de feature verificam conformidade com os princípios I–VII.

**Version**: 1.0.0 | **Ratified**: 2026-12-19 | **Last Amended**: 2026-12-19
