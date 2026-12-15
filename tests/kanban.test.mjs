import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script id="appCode">([\s\S]*?)<\/script>/)[1];

// As regras vivem no HTML para que o arquivo também funcione offline.
// Extraímos somente os trechos independentes de DOM para estes testes.
function fragment(start, end) {
  const from = script.indexOf(start);
  const until = script.indexOf(end, from);
  assert.ok(from >= 0 && until > from, 'Trecho ausente em index.html: ' + start);
  return script.slice(from, until);
}

const domain = runInNewContext([
  fragment('const demo=[', 'let data=getLocal'),
  fragment('const isLate=', 'function sla('),
  fragment('function meter(', 'function network('),
  fragment('function operationalItems()', 'function operationsBar('),
  fragment('const sampleCase=', 'const frozenCard='),
  'let data = base();',
  '({base, sampleCase, isLate, isDown, isIdle, fmt, meter, operationalItems})'
].join('\n'), {}, { timeout: 1000 });

test('o JavaScript do arquivo autônomo tem sintaxe válida', () => {
  new Script(script);
});

test('as ordens de exemplo têm identificadores únicos e frações possíveis', () => {
  const orders = domain.base();
  assert.equal(orders.length, 24);
  assert.equal(new Set(orders.map(t => t.id)).size, orders.length);
  assert.equal(new Set(orders.map(t => t.s)).size, 6);
  for (const order of orders) {
    assert.match(order.inep, /^0000\d{4}$/);
    assert.ok(order.done >= 0 && order.done <= order.total && order.total > 0);
    assert.ok(order.m >= order.notes.length);
  }
});

test('o caso do guia corresponde ao chamado da demonstração', () => {
  const t = domain.sampleCase();
  assert.equal(t.id, '900009');
  assert.equal(t.city, 'Vila Aurora, CE');
  assert.equal(domain.fmt(t.h), '59d');
  assert.ok(domain.isLate(t) && domain.isDown(t));
  assert.equal(t.notes.at(-1), 'Provedor avisado');
  const recovered = domain.base().find(t => t.id === '900014');
  assert.ok(domain.isLate(recovered) && recovered.done === recovered.total);
  assert.equal(domain.base().find(t => t.id === '900012').a, -1);
});

test('o SLA considera ordens em pausa apenas no denominador', () => {
  assert.equal(domain.isLate({s: 4, h: -1}), false);
  assert.equal(domain.isLate({s: 5, h: -1}), false);
  assert.equal(domain.isLate({s: 3, h: 0}), false);
  assert.equal(domain.operationalItems()[0][2], '25%');
  assert.equal(domain.isDown({s: 5, done: 0}), false);
  assert.equal(domain.isIdle({s: 5, simet: true}), false);
});

test('a barra deixa de ser segmentada acima de 28 dispositivos', () => {
  assert.equal(domain.meter(14, 28).match(/<i /g).length, 28);
  assert.equal(domain.meter(14, 29).match(/<i /g).length, 1);
  assert.match(domain.meter(15, 30), /width:50%/);
});

test('as doze rotas do guia têm nomes distintos', () => {
  const paths = [...fragment('const pages=[', 'const page=k').matchAll(/\['\w+','([a-z-]+)'/g)].map(m => m[1]);
  assert.equal(paths.length, 12);
  assert.equal(new Set(paths).size, 12);
});
