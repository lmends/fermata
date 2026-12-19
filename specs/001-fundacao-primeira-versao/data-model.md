# Data Model: 001

Dados em `src/data/`, sem banco. Nenhum campo de preço existe por decisão de produto (FR-005).

## Sabor
- `id` (slug), `nome`, `ingredientes` (texto), `grupo`: `"salgada" | "doce"`, `destaque?` (boolean)
- Regra: `mensagemPedido` derivada: `Olá, Fermata! Quero pedir a pizza *{nome}*. Vim pelo site.`
- Base comum de todas: "massa de longa fermentação, pasta de tomate e mussarela" (exceto Romeu e Julieta: creme de leite no lugar da pasta de tomate)

## Combo
- `nome` = "Combo Fermata", `descricao` = "Escolha 2 pizzas + refrigerante 1 L"
- Mensagem: `Olá, Fermata! Quero o *Combo Fermata* (2 pizzas + refrigerante 1 L). Vim pelo site.`

## Bebida
- `nome`, `opcoes[]` (ex.: Coca-Cola, Coca-Cola Zero), `tamanho` = "1 L"

## Brinde
- `titulo`, `descricao`: molheira de brigadeiro 50% cacau para a borda; `fonte`: post de 13/08

## Contato
- `whatsapp` (somente dígitos com DDI: `5532984015105`), `telefoneExibicao` "(32) 98401-5105", `instagram` URL, `cidade`, `mensagemPadrao`

## Regras de validação
- Nenhum texto dos dados contém `R$` ou dígitos de moeda (teste unitário)
- Todo `Sabor.id` único; `nome` não vazio
