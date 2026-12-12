import { Laptop } from '../types';
import { compareStrings } from '../utils/strings';

/**
 * Merge Sort buatan sendiri (stabil, O(n log n)) untuk mengurutkan berdasarkan Product.
 * Dipakai sebagai langkah persiapan sebelum Binary Search.
 */
export function mergeSortByProduct(input: Laptop[]): Laptop[] {
  const data = input.slice();
  const aux: Laptop[] = new Array(data.length);
  sortRange(data, aux, 0, data.length - 1);
  return data;
}

function sortRange(data: Laptop[], aux: Laptop[], lo: number, hi: number): void {
  if (lo >= hi) return;
  const mid = lo + Math.floor((hi - lo) / 2);
  sortRange(data, aux, lo, mid);
  sortRange(data, aux, mid + 1, hi);
  merge(data, aux, lo, mid, hi);
}

function merge(data: Laptop[], aux: Laptop[], lo: number, mid: number, hi: number): void {
  let i = lo;
  let j = mid + 1;
  let k = lo;
  while (i <= mid && j <= hi) {
    // "< 0" (bukan "<= 0") menjaga urutan data yang sama (stabil)
    if (compareStrings(data[j].productKey, data[i].productKey) < 0) aux[k++] = data[j++];
    else aux[k++] = data[i++];
  }
  while (i <= mid) aux[k++] = data[i++];
  while (j <= hi) aux[k++] = data[j++];
  for (let t = lo; t <= hi; t++) data[t] = aux[t];
}
