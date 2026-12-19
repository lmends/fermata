// Textos para IA (llms.txt e versões em Markdown), gerados dos mesmos dados do site.
// Sem preços, de propósito: os valores variam e são combinados no WhatsApp.
import { sabores, combos, bebidas, brinde, baseComum } from '../data/cardapio';
import { contato } from '../data/contato';

export function raiz(site: URL | undefined, base: string): URL {
  const b = base.endsWith('/') ? base : `${base}/`;
  return new URL(b, site ?? 'https://fermatapizzaria.com.br');
}

const md = (conteudo: string) =>
  new Response(conteudo.trim() + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export function llmsTxt(site: URL | undefined, base: string): Response {
  const r = raiz(site, base);
  const u = (p: string) => new URL(p, r).href;
  return md(`
# ${contato.nome}

> Delivery de pizzas de longa fermentação em ${contato.cidade}. Massa aerada, borda crocante e tostada, e uma molheira de brigadeiro 50% cacau para fechar. Os pedidos são feitos direto pelo WhatsApp, sem cadastro nem carrinho.

Para pedir, abra o WhatsApp (${contato.telefoneExibicao}) e escreva o sabor desejado; tamanho, valores e entrega são combinados na conversa. Os valores variam e por isso não estão publicados no site. Dias e horários mudam de semana para semana: ficam no destaque "Funcionamento" do Instagram ou podem ser perguntados no WhatsApp.

## Contato

- [WhatsApp (pedidos)](https://wa.me/${contato.whatsapp}): ${contato.telefoneExibicao}
- [Instagram ${contato.instagramUser}](${contato.instagram}): fotos, novidades e destaque de funcionamento

## Páginas do site

- [Início](${u('')}): a pizzaria, os sabores e o botão de pedido no WhatsApp
- [Cardápio](${u('#cardapio')}): combos, pizzas salgadas, pizza doce e bebidas
- [A massa](${u('massa/')}): como é a massa de longa fermentação, os quatro ingredientes e a anatomia da pizza

## Cardápio (resumo)

- Salgadas: ${sabores.filter((s) => s.grupo === 'salgada').map((s) => s.nome).join(', ')}.
- Doce: ${sabores.filter((s) => s.grupo === 'doce').map((s) => s.nome).join(', ')}.
- Combos: ${combos.map((c) => `${c.nome} (${c.descricao})`).join('; ')}.
- Bebidas: ${bebidas.map((b) => `${b.nome} ${b.tamanho}`).join('; ')}.
- Brinde: ${brinde.descricao}

## Optional

- [Cardápio completo em texto](${u('cardapio.md')}): todos os sabores com ingredientes, em Markdown
- [A massa em texto](${u('massa.md')}): resumo da página da massa, em Markdown
`);
}

export function cardapioMd(site: URL | undefined, base: string): Response {
  const r = raiz(site, base);
  const item = (s: (typeof sabores)[number]) => `- **${s.nome}**: ${s.ingredientes}.`;
  return md(`
# Cardápio da ${contato.nome}

Delivery em ${contato.cidade}. Pedidos pelo WhatsApp: ${contato.telefoneExibicao} (https://wa.me/${contato.whatsapp}). Valores não são publicados: variam e são combinados na conversa.

## Combos

${combos.map((c) => `- **${c.nome}**: ${c.descricao}.`).join('\n')}

## Pizzas salgadas

${baseComum}, em todas as salgadas.

${sabores.filter((s) => s.grupo === 'salgada').map(item).join('\n')}

## Pizza doce

${sabores.filter((s) => s.grupo === 'doce').map(item).join('\n')}

## Bebidas

${bebidas.map((b) => `- ${b.nome}, ${b.tamanho}.`).join('\n')}

## Brinde

${brinde.descricao}

Versão com fotos e botões de pedido: ${new URL('#cardapio', r).href}
`);
}

export function massaMd(site: URL | undefined, base: string): Response {
  const r = raiz(site, base);
  return md(`
# A massa da ${contato.nome}

Boa massa pede uma pausa. Na música, *fermata* é o sinal de segurar a nota um pouco mais; na pizza, é deixar a massa crescer no tempo dela. É daí que vem o nome da pizzaria.

## Só quatro ingredientes

Farinha, fermento, água e sal. O resto é tempo: massa aerada, com bordas levemente tostadas.

## Anatomia da pizza

1. **Cornicione**: borda crocante e aerada.
2. **Cobertura**: equilibrada e uniforme.
3. **Finalização e aroma**: parmesão e orégano.
4. **Pontos de leopardo**: indicador da longa fermentação.

## Do descanso ao forno

1. **Descansa**: a massa ganha tempo para crescer devagar.
2. **Cresce**: com o tempo fica leve, aerada e cheia de sabor.
3. **Vai ao forno**: recebe a cobertura e assa até a borda ficar crocante e tostada.
4. **Chega quentinha**: sai do forno e vem até você, com a molheira de brigadeiro.

Página completa: ${new URL('massa/', r).href}
Pedidos: https://wa.me/${contato.whatsapp}
`);
}
