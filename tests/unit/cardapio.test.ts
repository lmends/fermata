import test from 'node:test';
import assert from 'node:assert/strict';
import { sabores, combos, bebidas, brinde, baseComum } from '../../src/data/cardapio.ts';

test('9 sabores com ids únicos e textos preenchidos', () => {
  assert.equal(sabores.length, 9);
  assert.equal(new Set(sabores.map((s) => s.id)).size, sabores.length);
  for (const s of sabores) {
    assert.ok(s.nome.trim() && s.ingredientes.trim());
  }
});

test('nenhum dado do cardápio contém preço', () => {
  const tudo = JSON.stringify({ sabores, combos, bebidas, brinde, baseComum });
  assert.doesNotMatch(tudo, /R\$|reais|\d+,\d{2}/i);
  for (const s of sabores) assert.ok(!('preco' in s) && !('preço' in s));
});

test('combo e bebidas conforme referência', () => {
  assert.equal(combos.length, 2);
  for (const c of combos) assert.match(c.descricao, /refrigerante 1 L|Coca-Cola 1 L/);
  assert.equal(bebidas.length, 2);
});
