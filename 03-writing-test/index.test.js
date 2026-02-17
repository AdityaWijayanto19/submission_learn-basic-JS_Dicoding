import { sum } from "./index.js";
import test from "node:test";
import assert from "node:assert";

test("Menjumlahkan dua angka positif", () => {
  assert.strictEqual(sum(2, 3), 5);
});

test("Menjumlahkan dua angka negatif", () => {
  assert.strictEqual(sum(-2, -3), -5);
});

test(("Melihat tipe data pada result"), () => {
  assert.strictEqual(typeof sum(2, 3), 'number');
});
