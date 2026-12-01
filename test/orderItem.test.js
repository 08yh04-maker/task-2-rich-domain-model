const test = require("node:test");
const assert = require("node:assert/strict");
const { Product } = require("../domain/Product");
const { OrderItem } = require("../domain/OrderItem");

const p = new Product("A-1", "Клавиатура", 3000);

test("OrderItem: qty = 0 — ошибка", () => {
  assert.throws(() => new OrderItem(p, 0), /between 1 and 5/);
});

test("OrderItem: qty = 6 — ошибка", () => {
  assert.throws(() => new OrderItem(p, 6), /between 1 and 5/);
});

test("OrderItem: qty = 2.5 — ошибка", () => {
  assert.throws(() => new OrderItem(p, 2.5), /integer/);
});

test("OrderItem: subtotal считается корректно", () => {
  const item = new OrderItem(p, 3);
  assert.equal(item.subtotal, 9000);
});

test("OrderItem: decrease ниже 1 — ошибка", () => {
  const item = new OrderItem(p, 2);
  assert.throws(() => item.decrease(2), /between 1 and 5/);
});

test("OrderItem: increase сверх 5 — ошибка", () => {
  const item = new OrderItem(p, 4);
  assert.throws(() => item.increase(2), /between 1 and 5/);
});
