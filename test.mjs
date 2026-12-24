// node --test    Extrait les calculs de index.html, sans DOM.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
const ctx = vm.createContext({ Math });
vm.runInContext(script.slice(script.indexOf('const INFLATION'), script.indexOf('const STORE_KEY')) +
  script.slice(script.indexOf('function project'), script.indexOf('// ── scenario rows')), ctx);
const { project, income, freedomNumber, monthsToTarget } = ctx;

test('RRQ et PSV seulement à partir de 65 ans', () => {
  assert.equal(income(1200000, 55), 3000);
  assert.equal(income(1200000, 64), 3000);
  assert.equal(income(1200000, 65), 4500);
});

test('la cible de liberté finance exactement les dépenses, hors RRQ/PSV', () => {
  assert.equal(income(freedomNumber(3000), 50), 3000);
});

test('la projection et la recherche de cible suivent la même récurrence', () => {
  const v = project(10000, 1000, 0.07, 20);
  assert.equal(monthsToTarget(10000, 1000, 0.07, v[20] - 1), 240);
});

test('sans rendement réel, le capital est la somme des versements', () => {
  assert.equal(project(5000, 100, 0.02, 10)[10], 17000);
});
