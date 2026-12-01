const test = require("node:test");
const assert = require("node:assert/strict");
const { DiscountPolicy } = require("../domain/DiscountPolicy");

test("DiscountPolicy: без скидки до порога", () => {
  const p = new DiscountPolicy({ threshold: 10000, rate: 0.05 });
  assert.equal(p.apply(10000), 10000);
});

test("DiscountPolicy: скидка применяется выше порога", () => {
  const p = new DiscountPolicy({ threshold: 10000, rate: 0.05 });
  assert.equal(p.apply(12000), 11400);
});

test("DiscountPolicy: некорректный rate — ошибка", () => {
  assert.throws(() => new DiscountPolicy({ threshold: 10000, rate: 1.5 }));
});

test("DiscountPolicy: отрицательный threshold — ошибка", () => {
  assert.throws(() => new DiscountPolicy({ threshold: -1, rate: 0.05 }));
});
