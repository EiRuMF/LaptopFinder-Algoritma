import assert from 'node:assert/strict';
import test from 'node:test';
import { BinarySearch } from '../strategies/BinarySearch';
import { LinearSearch } from '../strategies/LinearSearch';
import { mergeSortByProduct } from '../strategies/mergeSort';
import { SearchContext } from '../strategies/SearchStrategy';
import { Laptop } from '../types';
import { compareStrings, normalizeKey } from '../utils/strings';

function make(names: string[]): Laptop[] {
  return names.map((product, i) => ({
    id: i + 1, company: 'X', product, typeName: 'Notebook', inches: 14, screenResolution: '', cpu: '', ram: '8GB',
    memory: '', gpu: '', opSys: '', weight: '', priceEuros: 1, originalIndex: i, productKey: normalizeKey(product),
  }));
}

const names = ['Zeta 9', 'Alpha 1', 'Mango 5', 'Beta 2', 'Kilo 7', 'Delta 4', 'Echo 3', 'Gamma 8', 'Omega 6', 'Sigma 0'];
const raw = make(names);
const sorted = mergeSortByProduct(raw);

test('compareStrings', () => {
  assert.equal(compareStrings('a', 'b'), -1);
  assert.equal(compareStrings('b', 'a'), 1);
  assert.equal(compareStrings('abc', 'abc'), 0);
  assert.equal(compareStrings('ab', 'abc'), -1);
});

test('mergeSort mengurutkan naik berdasarkan Product', () => {
  for (let i = 1; i < sorted.length; i++) assert.ok(compareStrings(sorted[i - 1].productKey, sorted[i].productKey) <= 0);
  assert.equal(sorted.length, raw.length);
});

test('Linear Search: ketemu, langkah = indeks + 1', () => {
  const r = new LinearSearch().search(raw, normalizeKey('Kilo 7'));
  assert.equal(r.found, true);
  assert.equal(r.index, 4);
  assert.equal(r.steps, 5);
});

test('Linear Search: tidak ketemu -> n langkah', () => {
  const r = new LinearSearch().search(raw, 'tidak ada');
  assert.equal(r.found, false);
  assert.equal(r.steps, raw.length);
});

test('Binary Search rekursif: ketemu pada semua elemen', () => {
  const bs = new BinarySearch();
  for (const l of sorted) {
    const r = bs.search(sorted, l.productKey);
    assert.equal(r.found, true);
    assert.equal(sorted[r.index].productKey, l.productKey);
  }
});

test('Binary Search: tidak ketemu -> maksimal floor(log2 n)+1 langkah', () => {
  const r = new BinarySearch().search(sorted, 'zzz');
  assert.equal(r.found, false);
  assert.ok(r.steps <= Math.floor(Math.log2(sorted.length)) + 1);
});

test('Strategy Pattern: dua algoritma bisa ditukar lewat context yang sama', () => {
  const ctx = new SearchContext(new LinearSearch());
  const a = ctx.execute(raw, 'echo 3');
  ctx.setStrategy(new BinarySearch());
  const b = ctx.execute(sorted, 'echo 3');
  assert.equal(raw[a.index].product, sorted[b.index].product);
});
