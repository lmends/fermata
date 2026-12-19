# PRD — Site da Fermata Pizzaria

> Status: **rascunho v0.1** · Data: 2026-12-19 · Modelo de negócio: permuta (site em troca de pizzas/consumo — termos a fechar, ver §12)
> Fontes: perfil público do Instagram [@fermatapizzaria](https://www.instagram.com/fermatapizzaria/) (visão sem login). Tudo marcado com **[CONFIRMAR]** não foi verificado e precisa vir do dono.

---

## 1. Resumo

Site de **uma página** (one-page) para a Fermata Pizzaria, delivery de pizzas de longa fermentação em São João del-Rei/MG. Objetivo único: **levar o visitante ao WhatsApp da pizzaria com o pedido já montado**. Sem formulário, sem carrinho, sem login, sem pagamento no site.

**Proposta de valor do site:** transformar o desejo ("quero uma pizza") em mensagem enviada em **no máximo 2 toques**.

## 2. O que sabemos da pizzaria (dados verificados no Instagram)

| Item | Dado | Fonte |
|---|---|---|
| Nome | Fermata Pizzaria (@fermatapizzaria) | Perfil |
| Posicionamento | "Delivery de Pizzas de longa fermentação" | Bio |
| Cidade | São João del-Rei (MG) | Bio |
| Telefone/WhatsApp | (32) 98401-5105 → `https://wa.me/5532984015105` | Bio + link |
| Audiência | ~508 seguidores (negócio pequeno, local) | Perfil |
| Conteúdo | Fotos, carrosséis e vídeos de pizza/preparo, postagem regular (último: 06/12/2026); 24 posts | Feed + print |
| Identidade visual (print) | Logo circular **verde-escuro com linha dourada** (fatia de pizza + trigo), "FERMATA" em serifada dourada e "pizzaria" em script; embalagem/artes com **faixa xadrez verde e creme** | `docs/refs/instagram-print-2026-12-19.png` |
| Voz (print) | Bem-humorada e direta: "Se a vida estiver massa…", "Pizza é janta", "Alguém aí pediu pizza? Entre em contato com a gente e peça a sua!" | Feed |
| Produto visto no feed | Pizza de borda alta e dourada (calabresa/frios, queijo), massa crua esticada, **pizza doce** com redemoinho de chocolate e creme branco; embalagem de caixa própria | Feed |
| Cardápio/Funcionamento | Existem como **imagens** nos destaques (dias da semana com datas, ex.: quarta a domingo); texto ilegível no print, precisa do arquivo original | Destaques |
| Destaques | Funcionamento · Cardápio · Nossas pizzas · Clientes · Preparos | Highlights |

### Lacunas (a levantar com o dono — bloqueiam o conteúdo final)
- [CONFIRMAR] Cardápio completo: sabores, ingredientes, tamanhos, preços, bebidas, adicionais.
- [CONFIRMAR] Dias/horários de funcionamento (a bio diz "Funcionamento da semana", muda por semana?).
- [CONFIRMAR] Área de entrega, taxa, tempo médio, retirada no local?
- [CONFIRMAR] Endereço/ponto de produção (só a cidade é pública).
- [CONFIRMAR] Detalhes da "longa fermentação" (horas, tipo de fermento, farinha) — é o diferencial, precisa ser exato.
- [CONFIRMAR] Formas de pagamento (Pix, cartão na entrega, dinheiro).
- [CONFIRMAR] Logo em alta resolução (vetor se houver) e códigos exatos das cores (verde/dourado/creme); fotos originais e autorização de uso. Os destaques "Cardápio" e "Funcionamento" são imagens: pedir os arquivos originais para transcrever.
- [CONFIRMAR] Se o número é WhatsApp Business (permite catálogo e mensagens automáticas).
- [CONFIRMAR] Domínio desejado (ex.: `fermatapizzaria.com.br`) e quem registra.
- [CONFIRMAR] Quem opera os pedidos no WhatsApp e se o pedido pré-montado (§6.2) atende o fluxo deles.

> Observação: o que não foi lido (legendas, cores reais, estilo das fotos, textos dos destaques) depende de acesso ao perfil logado ou de prints/arquivos enviados pelo dono.

## 3. Objetivos e métricas

| Objetivo | Métrica | Meta inicial |
|---|---|---|
| Gerar pedidos pelo WhatsApp | Cliques em CTA WhatsApp / sessão | ≥ 35% |
| Ser achado localmente | Aparecer para "pizza São João del-Rei", "pizzaria delivery São João del-Rei", "pizza longa fermentação" | Top 10 local em ~90 dias |
| Passar percepção premium/artesanal | Feedback qualitativo do dono | Aprovação do dono |
| Rapidez | Lighthouse mobile (Perf/A11y/SEO/Best Practices) | ≥ 95 / 100 / 100 / 100; LCP < 2,0 s em 4G |
| Fechar a permuta | Valor/termos acordados por escrito | Antes de codar |

Medição: eventos de clique no WhatsApp via analytics sem cookies (Plausible/Umami) ou equivalente leve — **sem banner de cookies**. [DECIDIR]

## 4. Público e contexto de uso

- Moradores de São João del-Rei e estudantes (UFSJ), 18–45 anos, pedindo **do celular**, muitas vezes vindo do **Instagram** (link da bio) ou do Google/Maps.
- Contexto: fome, pressa, conexão móvel variável. Querem ver a pizza, ver o preço, pedir.
- ~90% do tráfego esperado é mobile → **projeto mobile-first**.

## 5. Princípios de produto

1. **Um caminho só:** tudo leva ao WhatsApp.
2. **Apetite primeiro:** foto/vídeo real de pizza acima da dobra.
3. **Movimento com propósito:** anima para dar vida e guiar, nunca atrasa o pedido.
4. **Honesto e rápido:** só mostra o que é real (preços, horários atuais).
5. **Fácil de manter:** o dono atualiza cardápio e horário sem mexer em código (um arquivo de dados).

## 6. Escopo funcional

### 6.1 Seções da página (ordem)

1. **Hero** — headline, subtítulo, vídeo/foto da pizza saindo do forno, CTA primário "Pedir no WhatsApp", selo de status **"Aberto agora / Abre às XX:XX"** (calculado pelo horário configurado).
2. **O diferencial: longa fermentação** — storytelling visual do processo (massa → descanso → forno), com animação guiada por scroll. Linha do tempo "horas de fermentação" **[CONFIRMAR valores]**.
3. **Cardápio** — cards por sabor (foto, nome, ingredientes, preço por tamanho) com botão **"Pedir esta"** que abre o WhatsApp já citando o sabor. Filtros simples (tradicionais / especiais / doces / bebidas).
4. **Como pedir** — 3 passos (escolhe → toca no botão → confirma no WhatsApp) + área de entrega, taxa e tempo [CONFIRMAR].
5. **Prova social** — prints/depoimentos de clientes (destaque "Clientes" do Instagram), com autorização.
6. **Bastidores** — galeria/vídeos curtos dos preparos (destaque "Preparos"), link para o Instagram.
7. **Horários, área e contato** — horário da semana, cidade/bairros atendidos, mapa/link do Maps se houver endereço.
8. **Rodapé** — Instagram, WhatsApp, CNPJ/razão social se aplicável, crédito discreto do desenvolvedor (parte da permuta).
- **CTA flutuante** fixo no mobile ("Pedir no WhatsApp") em todas as seções, discreto no hero (não duplicar).

### 6.2 Mecânica do pedido (sem formulário)

Todo CTA é um link `https://wa.me/5532984015105?text=<mensagem codificada>`:

- Botão geral: `Olá, Fermata! Vim pelo site e quero fazer um pedido 🍕`
- Botão por sabor: `Olá, Fermata! Quero pedir a pizza *{sabor}* (tamanho: ____). Vim pelo site.`
- Fora do horário: o CTA continua funcionando, mas o selo informa quando abre.

Regras: sem coletar dados no site; sem carrinho; o "montar pedido" acontece na conversa. Evolução opcional (fase 2): seletor de tamanho que preenche a mensagem — ainda sem formulário, só altera o texto do link.

### 6.3 Fora do escopo (v1)
Pagamento online, carrinho, login, painel administrativo, integração com iFood/Anota AI, blog, multi-idioma, chatbot.

## 7. Experiência, movimento e identidade

**Direção criativa (proposta, validar com dono):** artesanal-contemporânea — "fermento, tempo e fogo", **ancorada na identidade que a marca já usa**: verde-escuro profundo como cor dominante, dourado como acento e creme/farinha como base, com o **padrão xadrez verde/creme** da embalagem como elemento gráfico (por exemplo em divisores e no cardápio). Tipografia expressiva com serifada de contraste para títulos (eco do logo) e texto legível; fotografia grande e crua, com textura de farinha/massa. Voz do texto: leve e bem-humorada, como no Instagram. Nome "Fermata" (pausa musical prolongada) pode virar conceito: **"a pausa que faz a diferença"** — o tempo da fermentação como marca. **[Validar: o dono usa esse conceito?]**

**Movimento (todos com `prefers-reduced-motion` respeitado):**
- Hero: vídeo curto em loop (muted, `playsinline`, poster otimizado) ou sequência de imagem com leve parallax.
- Scroll-driven animations (CSS nativo) para a linha do tempo da fermentação (massa "crescendo" conforme rola) e para o reveal dos cards.
- View Transitions para trocar filtros do cardápio e abrir detalhe do sabor.
- Micro-interações no CTA (press, hover, pulso sutil de atenção, sem ficar irritante).
- Marquee/ticker de ingredientes ou frases de marca, pausável.
- Orçamento de movimento: animar só `transform`/`opacity` (compositor), sem travar o LCP, sem layout shift.

**Skills de apoio ao design:** **Impeccable** (`/impeccable`) para direção, auditoria, polimento e anti-padrões de "cara de IA"; **modern-web-guidance** para as APIs web mais novas (já instalados em `.claude/skills/`).

## 8. Requisitos não funcionais

- **Performance:** LCP < 2,0 s em 4G; CLS < 0,05; INP < 200 ms; JS mínimo (alvo < 30 KB gz); imagens AVIF/WebP com `srcset`, LCP com `fetchpriority`, vídeo com lazy-load e poster.
- **Acessibilidade:** WCAG 2.2 AA, HTML semântico, foco visível, contraste, alvos de toque ≥ 44 px, alternativas textuais, reduced-motion.
- **SEO local:** `<title>`/meta, Open Graph/Twitter, `LocalBusiness` + `Restaurant`/`Menu` JSON-LD (horário, área, telefone, cardápio), `sitemap.xml`, `robots.txt`, **`llms.txt`** (§9), Google Business Profile vinculado ao site (ação para o dono), canonical e HTTPS.
- **Privacidade (LGPD):** sem cookies de rastreio, sem formulário, analytics sem cookie; política curta no rodapé.
- **Segurança:** headers (CSP, etc.) no host; sem dependências desnecessárias.
- **Compatibilidade:** progressive enhancement — navegadores sem scroll-driven animations/view transitions recebem a página completa, apenas sem o efeito.

## 9. SEO para IA — `llms.txt`

Arquivo `/llms.txt` na raiz do site (Markdown, formato da proposta llmstxt.org), curto e factual: quem somos, cidade, como pedir (link WhatsApp), horário, link do cardápio e do Instagram. Opcional: `/cardapio.md` com o cardápio em texto puro para ser lido por assistentes. **Um rascunho está em [`llms.txt.draft`](./llms.txt.draft)**; só publica depois de preenchidos os [CONFIRMAR]. Não prometer ganho de ranking: é complemento, não substitui o SEO tradicional.

## 10. Arquitetura e stack (proposta)

- **Astro (estático)** + CSS moderno puro (sem framework de UI) + TypeScript mínimo para: status aberto/fechado, geração dos links do WhatsApp, eventos de analytics.
- **Dados em arquivo único** (`src/data/cardapio.json` e `horarios.json`): atualizar cardápio/horário = editar um arquivo, sem tocar no layout.
- **Hospedagem (decidido): GitHub Pages**, para enviar a primeira versão ao dono. Deploy via GitHub Actions (`withastro/action`). Consequências:
  - Só conteúdo estático (ok, o site é estático) e HTTPS grátis.
  - **Caminho base:** enquanto estiver em `usuario.github.io/<repo>/`, configurar `site` e `base` no Astro e usar caminhos relativos ao base em links, imagens e no `llms.txt`. Com domínio próprio (CNAME) o `base` volta a `/`.
  - Não dá para definir headers HTTP (CSP, etc.): usar `<meta http-equiv>` onde possível; aceitar a limitação.
  - `llms.txt`, `robots.txt` e `sitemap.xml` só ficam na **raiz do domínio** em domínio próprio; em `usuario.github.io/<repo>/` ficam num subcaminho e crawlers/IA não os procuram ali. Por isso a versão de demonstração serve para aprovação, e **o SEO real só vale após o domínio próprio** (ex.: `fermatapizzaria.com.br` apontado ao Pages).
  - Repositório público (no plano grátis) → não versionar dados privados do dono; fotos só com autorização.
  - Limites suaves: ~1 GB de site, 100 GB/mês de banda — suficiente se as imagens forem otimizadas.
  - Domínio `.com.br` a cargo do cliente (~R$ 40/ano).
- Alternativa simples: HTML/CSS/JS sem build. Descartada por dificuldade de manter imagens responsivas e dados do cardápio, mas viável se quisermos zero dependências. [DECIDIR na constituição]
- Responsabilidade das referências: modern-web-guidance consultado a cada feature de CSS/HTML/performance (`search` → `retrieve`).

## 11. Processo de desenvolvimento

1. **Git** (branch `main`, uma branch por feature do spec-kit `NNN-nome`, commits convencionais).
2. **Spec-kit** (já inicializado em `.specify/` + skills `/speckit-*`): `constitution` → `specify` → `clarify` → `plan` → `tasks` → `analyze` → `implement`. Cada feature = uma versão/PR.
3. **Impeccable**: `/impeccable teach` (grava contexto de design do projeto) antes de qualquer UI; depois craft, critique, polish.
4. **modern-web-guidance**: consulta obrigatória nas features de CSS/animação/performance/acessibilidade.

### Roadmap de features (cada uma vira um `/speckit-specify`)

| # | Feature | Entrega |
|---|---|---|
| 001 | Fundação | Projeto Astro, tokens de design, layout, fontes, **deploy no GitHub Pages (Actions) com `base` configurado** — gera a URL de demonstração para o dono |
| 002 | Hero + CTA WhatsApp + status aberto/fechado | Primeira dobra funcional |
| 003 | Cardápio com "Pedir esta" | Dados em JSON, filtros, links por sabor |
| 004 | Seção longa fermentação (scroll-driven) | Storytelling animado |
| 005 | Prova social, bastidores, horários/área | Conteúdo completo |
| 006 | SEO técnico + `llms.txt` + JSON-LD | Indexação e IA |
| 007 | Performance/A11y/QA + analytics | Lighthouse alvo, testes em celular real |
| 008 | Entrega e treinamento | Domínio próprio no Pages (CNAME + HTTPS), `base` → `/`, publicar `llms.txt`/sitemap na raiz, Google Business, guia de edição do cardápio |

## 12. Permuta — pontos a alinhar (antes da v001)

- Escopo fechado = este PRD (mudanças grandes viram nova rodada).
- Contrapartida (quantidade de pizzas / período / consumo) — **[ACORDAR]**, por escrito.
- Cessão de uso de fotos/vídeos/nome pelo dono; direitos do site e do código (quem é dono, quem mantém).
- Quem paga domínio/hospedagem (GitHub Pages grátis; domínio ~R$ 40/ano).
- Manutenção pós-entrega (inclusa por X meses? atualização de cardápio?).
- Crédito do desenvolvedor no rodapé; autorização de usar o projeto no portfólio.
- Prazo e responsável por aprovar em cada etapa.

## 13. Riscos

| Risco | Mitigação |
|---|---|
| Dono demora a mandar cardápio/fotos | Conteúdo placeholder claramente marcado; congelar prazos |
| Fotos do Instagram com baixa resolução | Pedir originais; sessão rápida de fotos/vídeo no forno |
| Animações pesadas no celular simples | Orçamento de movimento, fallback estático, testes em Android de entrada |
| Cardápio/preço desatualizado no site | Dados em JSON + guia de edição simples; data "atualizado em" |
| Pedido via WhatsApp virar bagunça | Mensagem pré-formatada padronizada; opcional WhatsApp Business com saudação automática |
| Uso de imagem/marca sem autorização | Autorização por escrito (§12) |

## 14. Próximos passos imediatos

1. Enviar ao dono a lista de lacunas da §2 (checklist).
2. Receber logo, fotos/vídeos originais e cardápio.
3. Rodar `/speckit-constitution` com os princípios da §5 e requisitos da §8.
4. Rodar `/impeccable teach` com a direção da §7 (ajustada ao que o dono validar).
5. Abrir feature 001 com `/speckit-specify`.
