import { sum } from "./index.js";
import test from "node:test";
import assert from "node:assert";

(test("Menjumlahkan dua angka positif"),
  () => {
    const result = sum(2, 3);
    assert.strictEqual(result, 5);
  });

(test("Menjumlahkan dua angka negatif"),
  () => {
    const result = sum(-2, -3);
    assert.strictEqual(result, -5);
  });

(test("Melihat tipe data pada result"), () => {
    const result = sum(2, 3);
    assert.strictEqual(typeof result, "number");
});
