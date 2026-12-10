// Multiplies two numbers safely.
// Returns null if either input is missing, not a number, or the answer is too big to show.
function multiply(a, b) {
  const x = toNumber(a);
  const y = toNumber(b);
  if (x === null || y === null) return null;
  const answer = x * y;
  if (!Number.isFinite(answer)) return null;
  // Fix tiny rounding errors like 0.1 x 0.2 = 0.020000000000000004
  const cleaned = Number(answer.toPrecision(12));
  return Object.is(cleaned, -0) ? 0 : cleaned;
}

function toNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (text === "" || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text)) return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}

if (typeof module !== "undefined") module.exports = { multiply, toNumber };
