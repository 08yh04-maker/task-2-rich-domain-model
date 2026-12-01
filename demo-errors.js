// Демонстрация того, как модель защищает свои инварианты.
// Каждый блок ловит ошибку и показывает, что правило сработало.

const { Product } = require("./domain/Product");
const { Order } = require("./domain/Order");
const { DiscountPolicy } = require("./domain/DiscountPolicy");

const policy = new DiscountPolicy({ threshold: 10000, rate: 0.05 });

function expectError(label, fn) {
  try {
    fn();
    console.log(`[ОШИБКА ТЕСТА] ${label}: ошибка не была брошена`);
  } catch (err) {
    console.log(`[ok] ${label}: ${err.message}`);
  }
}

console.log("=== Инвариант: qty в позиции 1..5 ===\n");

const p = new Product("A-1", "Клавиатура", 3000);
const order = new Order({ id: "ORD-X", customerId: "C-1", discountPolicy: policy });

expectError("qty = 0", () => order.addItem(p, 0));
expectError("qty = 6", () => order.addItem(p, 6));
expectError("qty = 2.5", () => order.addItem(p, 2.5));

console.log("\n=== Инвариант: не более 10 товарных позиций ===\n");

const bigOrder = new Order({ id: "ORD-BIG", customerId: "C-2", discountPolicy: policy });
for (let i = 1; i <= 10; i++) {
  bigOrder.addItem(new Product(`ART-${i}`, `Товар ${i}`, 100), 1);
}
console.log(`Добавлено позиций: ${bigOrder.items.length} (максимум)`);

expectError("11-я позиция", () =>
  bigOrder.addItem(new Product("ART-11", "Товар 11", 100), 1)
);

console.log("\n=== Инвариант: агрегация не должна превышать 5 ===\n");

const aggOrder = new Order({ id: "ORD-AGG", customerId: "C-3", discountPolicy: policy });
aggOrder.addItem(p, 3);
expectError("addItem(3) при уже 3 (стало бы 6)", () => aggOrder.addItem(p, 3));

console.log("\n=== Инвариант: цена товара > 0 ===\n");

expectError("цена 0", () => new Product("A-9", "Бесплатно", 0));
expectError("цена -100", () => new Product("A-9", "Отрицательная", -100));

console.log("\n=== Инвариант: удаление несуществующей позиции ===\n");

expectError("removeItem('NO-SUCH')", () => aggOrder.removeItem("NO-SUCH"));
