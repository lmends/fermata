# Product

<!-- impeccable:product-schema 1 -->

> Inferido do PRD (`docs/PRD.md`) e do perfil público do Instagram, sem entrevista (usuário ausente). Itens marcados **[INFERIDO]** ou **[CONFIRMAR]** precisam de validação com o dono.

## Platform

web

## Stack
delegated: Astro estático + CSS moderno puro, hospedado no GitHub Pages (decisão do usuário para a v1; domínio próprio depois). Escolhido por manter cardápio/horário em arquivo de dados, imagens responsivas e zero servidor.

## Users
Moradores e estudantes de São João del-Rei/MG [INFERIDO], pedindo pelo celular, muitas vezes vindos do link da bio do Instagram ou do Google. Tarefa: ver a pizza, ver o preço e pedir rápido. Conexão móvel variável.

## Product Purpose
Site de uma página da Fermata Pizzaria, delivery de pizzas de longa fermentação. Existe para levar o visitante ao WhatsApp (https://wa.me/5532984015105) com o pedido já iniciado. Sucesso = cliques no WhatsApp por sessão e pedidos reais. Sem formulário, carrinho, login ou pagamento no site.

## Positioning
Pizza de longa fermentação, em delivery, em São João del-Rei. O diferencial a comunicar é o tempo de fermentação **[CONFIRMAR horas, fermento, farinha]**. Não afirmar nada além do que o dono confirmar.

## Operating Context
Site mantido pelo desenvolvedor em regime de permuta (termos a fechar, PRD §12). O dono atualiza cardápio e horários editando arquivos de dados (`cardapio.json`, `horarios.json`). Operação de pedidos inteira no WhatsApp do dono.

## Capabilities and Constraints
- Todo CTA é um link `wa.me` com texto pré-preenchido; por sabor: "Quero pedir a pizza *{sabor}*".
- Selo "aberto agora / abre às XX" calculado do horário configurado.
- Estático, sem cookies de rastreio (LGPD), analytics sem cookie.
- GitHub Pages: sem headers HTTP; `base` de caminho enquanto não houver domínio próprio; `llms.txt`/sitemap só valem na raiz de domínio próprio.
- Não decidido: cardápio e preços, horários, área/taxa de entrega, endereço, pagamento, domínio, analytics específico.

## Brand Commitments
Nome: Fermata Pizzaria (@fermatapizzaria). Bio oficial: "Delivery de Pizzas de longa fermentação", São João del-Rei.
Identidade existente (vista no print do Instagram, `docs/refs/instagram-print-2026-12-19.png`): logo circular verde-escuro com linha dourada (fatia de pizza e trigo), "FERMATA" em serifada dourada, "pizzaria" em script; artes e caixas com faixa xadrez verde e creme. Voz bem-humorada e direta ("Se a vida estiver massa…", "Pizza é janta"). Preservar logo e esquema verde/dourado/creme; códigos exatos de cor e arquivo vetorial **[CONFIRMAR]**. A ideia "Fermata = a pausa que faz a diferença" é proposta nossa, ainda não aprovada pelo dono.

## Evidence on Hand
Perfil público do Instagram (bio, telefone, 24 posts, ~508 seguidores, destaques: Funcionamento, Cardápio, Nossas pizzas, Clientes, Preparos) e um print em `docs/refs/instagram-print-2026-12-19.png`. Cardápio e funcionamento existem só como imagens nos destaques, ilegíveis no print. Não há preços transcritos, fotos originais, logo em alta resolução nem depoimentos no repositório. Não inventar nenhum deles.

## Product Principles
1. Um caminho só: tudo leva ao WhatsApp em até dois toques.
2. Apetite primeiro: foto/vídeo real de pizza antes de qualquer texto.
3. Movimento com propósito, nunca atrasa o pedido e respeita reduced-motion.
4. Só mostrar o que é verdade e atual (preço, horário, processo).
5. Fácil de manter pelo dono, sem tocar em layout.

## Accessibility & Inclusion
WCAG 2.2 AA, mobile-first, alvos de toque ≥ 44 px, `prefers-reduced-motion`, funcionar sem os recursos mais novos (progressive enhancement).
