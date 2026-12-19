import test from 'node:test';
import assert from 'node:assert/strict';
import { linkPedidoGeral, linkPedidoSabor, linkPedidoCombo, linkWhatsApp } from '../../src/lib/whatsapp.ts';

const texto = (url: string) => decodeURIComponent(new URL(url).searchParams.get('text') ?? '');

test('link geral abre o número da Fermata com a saudação', () => {
  const u = new URL(linkPedidoGeral());
  assert.equal(u.origin + u.pathname, 'https://wa.me/5532984015105');
  assert.equal(texto(linkPedidoGeral()), 'Olá, Fermata! Vim pelo site e quero fazer um pedido 🍕');
});

test('link por sabor cita o sabor exato', () => {
  assert.equal(texto(linkPedidoSabor('Pepperoni')), 'Olá, Fermata! Quero pedir a pizza *Pepperoni*. Vim pelo site.');
});

test('combo cita o nome e a composição', () => {
  assert.match(texto(linkPedidoCombo('Combo Casal', '1 pizza + 1 brotinho')), /\*Combo Casal\* \(1 pizza \+ 1 brotinho\)/);
});

test('mensagens não contêm preço', () => {
  for (const url of [linkPedidoGeral(), linkPedidoCombo('Combo Família', '2 pizzas'), linkPedidoSabor('Calabresa'), linkWhatsApp('x')]) {
    assert.doesNotMatch(texto(url), /R\$/);
  }
});
