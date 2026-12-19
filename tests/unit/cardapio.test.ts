import test from 'node:test';
import assert from 'node:assert/strict';
import { sabores, combo, bebidas, brinde, baseComum } from '../../src/data/cardapio.ts';

test('9 sabores com ids únicos e textos preenchidos', () => {
  assert.equal(sabores.length, 9);
  assert.equal(new Set(sabores.map((s) => s.id)).size, sabores.length);
  for (const s of sabores) {
    assert.ok(s.nome.trim() && s.ingredientes.trim());
  }
});

test('nenhum dado do cardápio contém preço', () => {
  const tudo = JSON.stringify({ sabores, combo, bebidas, brinde, baseComum });
  assert.doesNotMatch(tudo, /R\$|reais|\d+,\d{2}/i);
  for (const s of sabores) assert.ok(!('preco' in s) && !('preço' in s));
});

test('combo e bebidas conforme referência', () => {
  assert.match(combo.descricao, /2 pizzas \+ refrigerante 1 L/);
  assert.equal(bebidas.length, 2);
});
