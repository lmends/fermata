# Feature Specification: Primeira versão publicada do site da Fermata Pizzaria

**Feature Branch**: `001-fundacao-primeira-versao`

**Created**: 2026-12-19

**Status**: Implementado (v0.1.0)

**Input**: User description: "Feature 001 do roadmap do PRD (docs/PRD.md): fundação e primeira versão publicada do site de uma página da Fermata Pizzaria, com identidade visual da marca (verde, dourado, creme, xadrez), hero com movimento, botão de pedido no WhatsApp, cardápio real (extraído do story do Instagram) **sem preços**, menção ao brinde (molheira de brigadeiro 50% cacau) e publicação em endereço público para o dono aprovar. Hospedagem: GitHub Pages."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Pedir uma pizza pelo WhatsApp em até 2 toques (Priority: P1)

Uma pessoa de São João del-Rei abre o site pelo celular, vinda do Instagram. Vê logo uma pizza apetitosa, entende que é delivery de pizza de longa fermentação e toca em "Pedir no WhatsApp". O WhatsApp abre na conversa com a Fermata, com a mensagem de pedido já escrita. Basta enviar.

**Why this priority**: É o único objetivo de conversão do site (Princípio I da constituição). Sem isso, o site não tem função.

**Independent Test**: Abrir o site em um celular, tocar no botão principal e confirmar que o WhatsApp abre no número da Fermata com o texto pré-preenchido. Entrega valor sozinha, mesmo sem cardápio.

**Acceptance Scenarios**:

1. **Given** o visitante está na primeira tela do site, **When** toca em "Pedir no WhatsApp", **Then** o WhatsApp abre na conversa com (32) 98401-5105 e uma mensagem de saudação de pedido já preenchida.
2. **Given** o visitante rolou a página, **When** quer pedir, **Then** encontra um botão de pedido sempre acessível no celular, sem precisar voltar ao topo.
3. **Given** o visitante está no computador, **When** clica no botão, **Then** abre o WhatsApp Web ou o app com a mesma conversa e mensagem.

---

### User Story 2 - Ver o cardápio e pedir um sabor específico (Priority: P2)

O visitante rola até o cardápio, lê os sabores com seus ingredientes, e toca em "Pedir esta" no sabor escolhido. O WhatsApp abre com uma mensagem citando aquele sabor. O cardápio não mostra preços.

**Why this priority**: Reduz a conversa de ida e volta e mostra o produto, mas o pedido já funciona sem ele (US1).

**Independent Test**: Conferir que todos os sabores do cardápio de referência aparecem, que nenhum valor em reais aparece, e que cada botão abre o WhatsApp citando o sabor correto.

**Acceptance Scenarios**:

1. **Given** o visitante está na seção de cardápio, **When** lê um sabor, **Then** vê nome e ingredientes, sem nenhum preço.
2. **Given** o visitante toca em "Pedir esta" no sabor "Pepperoni", **When** o WhatsApp abre, **Then** a mensagem pré-preenchida cita "Pepperoni".
3. **Given** o cardápio tem sabores salgados, o combo e as bebidas, **When** o visitante rola a seção, **Then** os três grupos aparecem separados e fáceis de achar.
4. **Given** o visitante quer o combo, **When** toca no botão do combo, **Then** a mensagem cita o Combo Fermata (2 pizzas + refrigerante 1 L).

---

### User Story 3 - Sentir a identidade da Fermata e ver movimento (Priority: P2)

O visitante percebe que é a mesma marca do Instagram: verde-escuro, dourado, creme e a faixa xadrez. A página tem movimento (entradas ao rolar, hero com vida, destaque para a longa fermentação e para o brinde de molheira de brigadeiro) sem atrapalhar a leitura ou o pedido.

**Why this priority**: É o que diferencia o site de um cardápio comum e convence o dono na permuta; mas não bloqueia o pedido.

**Independent Test**: Comparar o site com o perfil do Instagram (reconhecimento da marca) e rolar a página no celular confirmando que há movimento e que desativá-lo nas configurações do aparelho deixa a página completa e estática.

**Acceptance Scenarios**:

1. **Given** o visitante abre o site, **When** a página carrega, **Then** reconhece logo, cores e xadrez da marca.
2. **Given** o visitante rola a página, **When** novas seções entram na tela, **Then** elas surgem com animação suave que não atrasa a leitura.
3. **Given** o aparelho tem "reduzir movimento" ativado, **When** abre o site, **Then** todo o conteúdo aparece completo, sem animações.
4. **Given** o visitante vê a seção de diferenciais, **When** lê, **Then** encontra a mensagem da longa fermentação e o brinde ("sua pizza vem com uma molheira de brigadeiro 50% cacau para a borda").

---

### User Story 4 - Dono acessa e aprova a primeira versão por um link público (Priority: P1)

O desenvolvedor publica o site em um endereço público e envia o link ao dono da pizzaria, que abre no próprio celular, confere textos e botões e dá o retorno.

**Why this priority**: O objetivo desta feature é a primeira versão ser vista e aprovada pelo dono; sem link público não há permuta.

**Independent Test**: Abrir o link público em um celular sem nenhuma preparação e ver o site completo, com imagens, estilos e botões funcionando.

**Acceptance Scenarios**:

1. **Given** o site foi publicado, **When** qualquer pessoa abre o link, **Then** vê a página completa com imagens, fontes e botões funcionando.
2. **Given** o desenvolvedor altera o conteúdo e confirma a mudança no repositório, **When** a publicação termina, **Then** o link público mostra a versão nova sem passos manuais.
3. **Given** o link está em um subcaminho (endereço provisório), **When** o visitante navega entre as âncoras da página, **Then** nenhum link, imagem ou fonte quebra.

---

### Edge Cases

- WhatsApp não instalado no aparelho: o link deve abrir a alternativa web do WhatsApp, não uma página de erro.
- Conexão lenta (4G fraco): texto e botão de pedido aparecem antes das imagens e vídeos pesados; a página nunca "pula" de lugar ao carregar.
- "Reduzir movimento" ativado, ou navegador sem suporte a algum recurso visual novo: página completa e legível, só sem o efeito.
- Cardápio, combo, bebidas ou horários mudam: a alteração deve ser feita em um único arquivo de conteúdo, sem mexer no visual.
- Fotos reais ainda não enviadas pelo dono: a página usa as imagens disponíveis em `docs/refs/` ou espaços de imagem claramente provisórios, nunca fotos de banco de imagens apresentadas como se fossem da Fermata.
- Horários ainda desconhecidos: não exibir selo "aberto agora" nem horário inventado; usar o texto "Confira o funcionamento da semana no WhatsApp/Instagram" com link.
- Texto muito longo de ingredientes em tela pequena (320 px): não pode estourar o cartão nem exigir rolagem horizontal.
- Visitante sem JavaScript: o conteúdo e os botões de pedido continuam funcionando.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site MUST ser uma única página em português do Brasil, com seções: abertura (hero), diferencial da longa fermentação com o brinde, cardápio, como pedir, funcionamento/contato e rodapé.
- **FR-002**: Todo botão de pedido MUST abrir uma conversa do WhatsApp com (32) 98401-5105 e uma mensagem pré-preenchida em português; o site MUST NOT ter formulário, carrinho, login nem pagamento.
- **FR-003**: Cada sabor do cardápio MUST ter um botão "Pedir esta" cuja mensagem cita o nome do sabor; o Combo Fermata e as bebidas MUST ter botão equivalente quando fizer sentido pedir isoladamente.
- **FR-004**: O site MUST exibir o cardápio de referência (ver "Conteúdo de referência"): 9 sabores com ingredientes, o Combo Fermata e as bebidas.
- **FR-005**: O site MUST NOT exibir nenhum preço ou valor em reais, em nenhuma seção, nem texto que os mencione; valores serão tratados na conversa do WhatsApp.
- **FR-006**: Um botão de pedido MUST permanecer acessível em todo o percurso da página no celular, sem cobrir conteúdo importante nem duplicar o botão do hero enquanto o hero está visível.
- **FR-007**: O visual MUST seguir a identidade existente da marca: logo circular verde com dourado, esquema verde-escuro/dourado/creme e faixa xadrez verde e creme como elemento gráfico; tom de voz leve e bem-humorado, como no Instagram.
- **FR-008**: A página MUST ter movimento perceptível (hero e entrada de seções ao rolar) e MUST respeitar a preferência do aparelho por movimento reduzido, mostrando tudo estático e completo nesse caso.
- **FR-009**: O brinde MUST ser comunicado: a pizza acompanha uma molheira de brigadeiro 50% cacau para a borda. O texto deve vir do post do Instagram, sem prometer condições não confirmadas (ver Assumptions).
- **FR-010**: O conteúdo editável (sabores, ingredientes, combo, bebidas, textos de mensagem, telefone, links) MUST ficar em um único local de dados separado do visual, para o dono ou o desenvolvedor atualizarem sem alterar o layout.
- **FR-011**: O site MUST estar publicado em um endereço público estável, e cada alteração confirmada no repositório MUST gerar nova publicação automaticamente.
- **FR-012**: Todos os links, imagens e fontes MUST funcionar tanto em endereço provisório com subcaminho quanto em domínio próprio futuro, sem retrabalho do conteúdo.
- **FR-013**: O site MUST ser acessível (WCAG 2.2 AA): estrutura semântica, navegação por teclado, foco visível, contraste suficiente, alternativas textuais para imagens, alvos de toque confortáveis.
- **FR-014**: O site MUST NOT usar cookies de rastreio nem coletar dados pessoais.
- **FR-015**: A página MUST incluir metadados básicos para compartilhamento (título, descrição, imagem de prévia) e informar a cidade e o contato, para uma prévia boa ao colar o link no WhatsApp ou Instagram.
- **FR-016**: O site MUST NOT exibir horário de funcionamento específico, selo de "aberto agora", endereço, área ou taxa de entrega enquanto não confirmados pelo dono; no lugar, MUST orientar a consultar o funcionamento da semana pelo Instagram/WhatsApp.

### Key Entities *(include if feature involves data)*

- **Sabor**: nome, ingredientes (descrição), grupo (salgada, doce), imagem opcional, mensagem de pedido derivada do nome.
- **Combo**: nome, composição (2 pizzas à escolha + refrigerante 1 L), mensagem de pedido.
- **Bebida**: nome/variações (Coca-Cola ou Zero 1 L; Guaraná ou Zero 1 L), sem preço.
- **Brinde**: molheira de brigadeiro 50% cacau que acompanha a pizza.
- **Contato**: telefone/WhatsApp, Instagram, cidade, mensagem padrão de saudação.
- **Identidade da marca**: logo, cores (verde-escuro, dourado, creme), padrão xadrez, estilo de títulos, tom de voz.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em teste com 5 pessoas num celular, 100% conseguem abrir a conversa de pedido no WhatsApp em até 2 toques a partir da primeira tela, em menos de 10 segundos.
- **SC-002**: 100% dos sabores, o combo e as bebidas do cardápio de referência aparecem no site e 0 valores em reais aparecem em qualquer parte da página.
- **SC-003**: Cada botão "Pedir esta" abre o WhatsApp citando o sabor correto em 100% dos casos testados.
- **SC-004**: A primeira tela mostra o texto principal e o botão de pedido em até 2 segundos em conexão móvel 4G típica, sem a página "pular" ao carregar.
- **SC-005**: Auditoria automatizada em celular atinge pelo menos 95 em desempenho e 100 em acessibilidade, boas práticas e SEO.
- **SC-006**: Com "reduzir movimento" ativo, 100% do conteúdo e dos botões continuam visíveis e utilizáveis, sem animações.
- **SC-007**: O dono abre o link no próprio celular, sem instalar nada, e o site completo carrega na primeira tentativa; uma alteração de conteúdo feita pelo desenvolvedor aparece no link público em até 10 minutos.
- **SC-008**: Em teste rápido de reconhecimento, 4 de 5 pessoas que seguem o Instagram da Fermata identificam o site como da mesma marca.

## Assumptions

- Escopo desta feature = primeira versão publicável para aprovação do dono; refinamentos (filtros do cardápio, seção de prova social, galeria de bastidores, SEO técnico completo, `llms.txt` em domínio próprio, analytics) ficam nas features 002 em diante do roadmap do PRD.
- O cardápio de referência vem do story "Cardápio" do Instagram, visto em print parcial; pode haver itens abaixo do trecho visível (por exemplo, mais bebidas ou pizzas doces) e o dono deve confirmar a lista final.
- Preços ficam fora do site por decisão do desenvolvedor (valores variam); o site não deve sugerir faixa de preço.
- O texto do print indica pizza de 35 cm com 8 fatias; a medida só será exibida após confirmação do dono (leitura parcial).
- O brinde vem de um post de agosto; o site o apresenta como diferencial da marca, mas a regra exata (para todas as pizzas? por tempo limitado?) deve ser confirmada antes de afirmar "todo pedido".
- Funcionamento (dias e horários) existe só como imagem nos destaques; sem texto confirmado, o site orienta consultar o Instagram/WhatsApp.
- Fotos e logo vêm do Instagram em `docs/refs/`, com baixa resolução; usadas provisoriamente até o dono enviar originais e autorizar o uso.
- O site é hospedado no GitHub Pages em endereço provisório; domínio próprio e SEO completo vêm depois.
- Público principal: celular, São João del-Rei, vindo do Instagram.
- Dependências externas: número de WhatsApp (32) 98401-5105 ativo; repositório no GitHub com Pages habilitado, acesso do desenvolvedor.

## Conteúdo de referência

Cardápio base (transcrito do story "Cardápio"; **sem preços** de propósito). Todas as pizzas: massa de longa fermentação, pasta de tomate e mussarela, salvo indicação.

| Sabor | Ingredientes além da base |
|---|---|
| Marguerita | Tomate; finalização com manjericão e parmesão |
| Quatro queijos | Provolone, requeijão cremoso; finalização com parmesão e orégano |
| Calabresa | Calabresa, cebola; finalização com parmesão e orégano |
| Frango cremoso com bacon | Frango desfiado, bacon, requeijão cremoso; finalização com parmesão e orégano |
| Frango cremoso | Frango desfiado, requeijão cremoso; finalização com parmesão e orégano |
| Lombinho cremoso | Lombo canadense, requeijão cremoso; finalização com parmesão e orégano |
| Pepperoni | Pepperoni, requeijão cremoso; finalização com parmesão e orégano |
| Bacon com geleia de abacaxi com pimenta | Bacon; finalização com parmesão e geleia de abacaxi com pimenta |
| Romeu e Julieta | Creme de leite (no lugar da pasta de tomate), mussarela, goiabada, cream cheese; finalização com parmesão |

- **Combo Fermata**: escolha 2 pizzas + refrigerante 1 L.
- **Bebidas**: Coca-Cola ou Zero 1 L; Guaraná ou Zero 1 L.
- **Brinde**: molheira de brigadeiro 50% cacau para a borda (post de 13/08 no Instagram).
- Imagens de referência: `docs/refs/cardapio-story-2026-12-19.png`, `docs/refs/brinde-borda-brigadeiro.png`, `docs/refs/instagram-print-2026-12-19.png`.
