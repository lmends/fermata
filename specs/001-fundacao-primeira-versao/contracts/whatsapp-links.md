# Contrato: links de pedido

Interface única da página com o exterior (WhatsApp). Gerada em build por `src/lib/whatsapp.ts`.

- Formato: `https://wa.me/{DDI+DDD+numero}?text={mensagem URL-encoded}`
- Número: `5532984015105`
- Mensagem padrão: `Olá, Fermata! Vim pelo site e quero fazer um pedido 🍕` (o emoji faz parte do texto da mensagem enviada, não é ícone da interface)
- Mensagem por sabor: `Olá, Fermata! Quero pedir a pizza *{nome}*. Vim pelo site.`
- Mensagem do combo: `Olá, Fermata! Quero o *Combo Fermata* (2 pizzas + refrigerante 1 L). Vim pelo site.`
- Elemento: `<a href target="_blank" rel="noopener">`; texto do link descreve a ação ("Pedir esta: Pepperoni").
- Garantias testadas: `decodeURIComponent` da query devolve a mensagem exata; sem `R$`; sem dados pessoais.
