const test = require("node:test");
const assert = require("node:assert");
const { multiply } = require("../multiply.js");

const ok = [
  [6, 7, 42], ["3", "4", 12], [2.5, 4, 10], [-3, 5, -15], [-3, -5, 15],
  [0, 99, 0], [-0, 5, 0], [0.1, 0.2, 0.02], ["  8 ", "2", 16], ["+4", "2", 8],
  [".5", "4", 2], ["1e3", "2", 2000], [1000000, 1000000, 1e12], [1, 1, 1],
  ["007", "3", 21], [123456789, 9, 1111111101]
];
for (const [a, b, want] of ok) {
  test(`multiply(${JSON.stringify(a)}, ${JSON.stringify(b)}) = ${want}`, () => {
    assert.strictEqual(multiply(a, b), want);
  });
}

const bad = [
  ["", 5], [5, ""], ["   ", 5], ["abc", 5], ["5abc", 2], ["1,000", 2], ["--5", 2],
  [null, 5], [undefined, 5], [NaN, 5], [Infinity, 2], ["Infinity", 2],
  [{}, 2], [[], 2], [true, 2], ["0x10", 2], [1e200, 1e200]
];
for (const [a, b] of bad) {
  test(`multiply(${String(a)}, ${String(b)}) is rejected`, () => {
    assert.strictEqual(multiply(a, b), null);
  });
}

test("is the same either way round", () => {
  for (let i = 0; i < 200; i++) {
    const a = Math.round((Math.random() - 0.5) * 2000);
    const b = Math.round((Math.random() - 0.5) * 2000);
    assert.strictEqual(multiply(a, b), multiply(b, a));
    assert.strictEqual(multiply(a, b), a * b + 0);
  }
});
