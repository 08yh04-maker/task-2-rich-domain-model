const test = require("node:test");
const assert = require("node:assert/strict");
const { Product } = require("../domain/Product");
const { Order } = require("../domain/Order");
const { DiscountPolicy } = require("../domain/DiscountPolicy");

const policy = new DiscountPolicy({ threshold: 10000, rate: 0.05 });
const keyboard = new Product("A-1", "Клавиатура", 3000);
const mouse = new Product("A-2", "Мышь", 1500);

function makeOrder() {
  return new Order({ id: "ORD-1", customerId: "C-1", discountPolicy: policy });
}

test("Order: пустой заказ имеет total = 0", () => {
  assert.equal(makeOrder().total, 0);
});

test("Order: добавление позиций и подсчёт total", () => {
  const o = makeOrder();
  o.addItem(keyboard, 2);
  o.addItem(mouse, 1);
  assert.equal(o.total, 7500);
  assert.equal(o.items.length, 2);
});

test("Order: агрегация одинакового товара", () => {
  const o = makeOrder();
  o.addItem(keyboard, 2);
  o.addItem(keyboard, 1);
  assert.equal(o.items.length, 1);
  assert.equal(o.items[0].qty, 3);
  assert.equal(o.total, 9000);
});

test("Order: агрегация сверх 5 единиц — ошибка", () => {
  const o = makeOrder();
  o.addItem(keyboard, 3);
  assert.throws(() => o.addItem(keyboard, 3), /between 1 and 5/);
});

test("Order: не более 10 товарных позиций", () => {
  const o = makeOrder();
  for (let i = 1; i <= 10; i++) {
    o.addItem(new Product(`ART-${i}`, `Товар ${i}`, 100), 1);
  }
  assert.equal(o.items.length, 10);
  assert.throws(
    () => o.addItem(new Product("ART-11", "Товар 11", 100), 1),
    /more than 10/
  );
});

test("Order: удаление позиции", () => {
  const o = makeOrder();
  o.addItem(keyboard, 2);
  o.addItem(mouse, 1);
  o.removeItem("A-2");
  assert.equal(o.items.length, 1);
  assert.equal(o.total, 6000);
});

test("Order: удаление несуществующей позиции — ошибка", () => {
  const o = makeOrder();
  assert.throws(() => o.removeItem("NO-SUCH"), /no item/);
});

test("Order: discountedTotal без скидки при сумме <= 10000", () => {
  const o = makeOrder();
  o.addItem(keyboard, 2);
  o.addItem(mouse, 1);
  assert.equal(o.total, 7500);
  assert.equal(o.discountedTotal, 7500);
});

test("Order: discountedTotal со скидкой при сумме > 10000", () => {
  const o = makeOrder();
  o.addItem(keyboard, 3); // 9000
  o.addItem(mouse, 1);    // +1500 = 10500
  assert.equal(o.total, 10500);
  assert.equal(o.discountedTotal, 9975);
});

test("Order: items возвращает копию (нельзя мутировать список)", () => {
  const o = makeOrder();
  o.addItem(keyboard, 1);
  const items = o.items;
  items.push("fake");
  assert.equal(o.items.length, 1);
});
