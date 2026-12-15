import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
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

test('as treze rotas do guia têm nomes distintos', () => {
  const paths = [...fragment('const pages=[', 'const page=k').matchAll(/\['\w+','([a-z-]+)'/g)].map(m => m[1]);
  assert.equal(paths.length, 13);
  assert.ok(paths.includes('animacoes'));
  assert.equal(new Set(paths).size, paths.length);
});

const reply = runInNewContext([
  fragment('const simple=', 'const getLocal='),
  fragment('const people=', 'lanes.forEach'),
  fragment('const stageName=', '\n'),
  fragment('function globoReply(', 'const chatSuggestions='),
  'globoReply'
].join('\n'), { ...domain }, { timeout: 1000 });

test('o Globo usa os mesmos indicadores do quadro e ordena pelo prazo', () => {
  const orders = domain.base();
  const answer = reply('Resumir o turno', orders);
  assert.match(answer.text, /20 ordens em aberto · 4 concluídas/);
  assert.deepEqual(Array.from(answer.counts), [5, 8, 5]);
  assert.deepEqual(Array.from(answer.items, t => t.id), ['900009', '900010', '900012']);
  assert.equal(reply('SLA vencido', orders).items.length, orders.filter(domain.isLate).length);
  assert.equal(reply('Sites em falha', orders).items.length, orders.filter(domain.isDown).length);
  assert.equal(reply('Sem analista', orders).items.length, orders.filter(t => t.a === -1 && t.s !== 5).length);
  assert.ok(reply('Quais vencem em 24h?', orders).items.every(t => {
    const os = orders.find(o => o.id === t.id);
    return os.s < 4 && os.h >= 0 && os.h <= 24;
  }));
});

test('o chat diferencia o prazo da rede e recupera a OS por cidade ou código', () => {
  const orders = domain.base();
  assert.equal(reply('Porto Ambar', orders).items[0].id, '900012');
  const answer = reply('Como está a OS #900014?', orders);
  assert.match(answer.text, /Rede normalizada \(5\/5\)/);
  assert.match(answer.text, /SLA venceu há 4h/);
  assert.match(reply('Próximo passo', orders, '', '900014').text, /Valide a conexão/);
  assert.match(reply('Ver última nota', orders, '', '900009').text, /Provedor avisado/);
  assert.match(reply('Rascunhar nota', orders, '900009').text, /Rascunho para a OS #900009/);
});

test('o chat não altera ordens e trata referências ausentes ou contraditórias', () => {
  const orders = domain.base();
  const before = JSON.stringify(orders);
  assert.match(reply('Feche a OS #900009', orders).text, /só consulto/);
  assert.match(reply('OS #999999', orders).text, /Não encontrei/);
  assert.match(reply('Resumir a OS #900012', orders, '900014').text, /diferente/);
  assert.match(reply('Rascunhar nota', orders).text, /Qual OS/);
  assert.deepEqual(Array.from(reply('Resumir o turno', []).counts), [0, 0, 0]);
  assert.equal(JSON.stringify(orders), before);
});

test('uma consulta nova acompanha o quadro e conserva o resultado histórico', () => {
  const orders = domain.base();
  const old = reply('SLA vencido', orders);
  orders.find(t => t.id === '900009').s = 5;
  assert.equal(reply('SLA vencido', orders).items.length, 4);
  assert.equal(old.items.length, 5);
  assert.equal(old.items[0].status, '59d de atraso');
});

const gallery = runInNewContext([
  fragment('const globoScenes=[', 'const motionSymbol='),
  fragment('function motionPoster(', 'function closeFilm('),
  '({globoScenes, galleryHash, sceneAt, motionPoster})'
].join('\n'), {}, {timeout:1000});
const zipped = html.match(/<template id="globoPack">([^<]+)<\/template>/)[1];
const originalWelcome = JSON.parse(script.match(/^const globoWelcome=(.+);$/m)[1]).replaceAll('linear 1 both', 'linear infinite both');
const scenes = [originalWelcome, ...JSON.parse(gunzipSync(Buffer.from(zipped, 'base64')).toString('utf8'))];

test('as 12 cenas têm destinos compartilháveis e instruções de uso próprias', () => {
  const {globoScenes, galleryHash, sceneAt} = gallery;
  assert.equal(globoScenes.length, 12);
  assert.equal(new Set(globoScenes.map(s => s.use)).size, 12);
  assert.equal(new Set(globoScenes.map(s => s.care)).size, 12);
  for (const [i, s] of globoScenes.entries()) {
    assert.equal(sceneAt(galleryHash(i)), i);
    assert.ok(s.use && s.care && s.title && s.description && s.category);
    assert.ok(s.duration > 0 && s.frame > 0 && s.frame < 1);
  }
  assert.equal(sceneAt('animacoes/suporte'), 9);
  assert.equal(sceneAt('animacoes/desconhecida'), 0);
});

// SHA-256 dos arquivos originais em GTSnet-globo/svg, na ordem do kit.
const kitHashes = [
  '49ac7d26575bcfea5d025b8f38fe686ae87c9f8434da6f14d0ff76a461a90999',
  '6dbff7f52c595fceceb5443f54497d380b6911e4f7982cc1da02b1dac2c28365',
  'fab539d43f121fb1ac441096ce7480d72feb0508acf10814f0e6c2e1ce382f29',
  '908ddcb2e50448a1ff1d9e53167bb86efea198a2e8e6f56f0b3d61859c104df2',
  'eba6f9960b3b8593117e4333ffa8054aaf7f744e88cdd5f526cc3704d330c6a1',
  'ba38007a3445fae9861a15b41cc4b5c838bfd91a14ba0c667959c05deb500600',
  '69eefea2346e49bd1c2ca314367822482b04e261105418ee9d0eefe0bba0035c',
  'd119dcac98e7684c2cb2f278216024491e00683b3e4a259c9952c0a7332f1233',
  'd821183c6abccb66fd635e5b55234cba2bff08bac39344c046c0ed05c9f5527a',
  '44ef66ff7ba5fb020e6c2c8e9632d2cd5bfffb1752a2b80c94eed39e4dbdafbd',
  '7d59d04275be354f08fdd1bde57995e9f7522219e53e70e8a5786eb7ba178064',
  'a47f823402388777531a8a6cd3fdb3c57f6a00cbabdc75893e8778a753702717'
];
test('o download de cada cena preserva o SVG animado do kit', () => {
  assert.equal(scenes.length, 12);
  scenes.forEach((svg, i) => {
    const {duration} = gallery.globoScenes[i];
    assert.equal(createHash('sha256').update(svg).digest('hex'), kitHashes[i]);
    assert.ok(svg.includes(duration+'s linear infinite both') || svg.includes(duration.toFixed(1)+'s linear infinite both'));
    assert.match(svg, /prefers-reduced-motion: no-preference/);
    assert.doesNotMatch(svg, /<script|<foreignObject|<iframe|onload=|href=|@import/i);
  });
});
test('as miniaturas mostram poses estáticas e preservam as formas de cada SVG', () => {
  scenes.forEach((svg, i) => {
    const still = gallery.motionPoster(svg, gallery.globoScenes[i].frame);
    assert.doesNotMatch(still, /@keyframes|animation:/);
    assert.match(still, /transform:matrix\(/);
    assert.equal(still.split('</style>')[1], svg.split('</style>')[1]);
  });
});
