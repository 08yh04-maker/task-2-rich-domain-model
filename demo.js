// Примеры использования Rich Domain Model.

const { Product } = require("./domain/Product");
const { Order } = require("./domain/Order");
const { DiscountPolicy } = require("./domain/DiscountPolicy");

console.log("=== Пример 1: заказ со скидкой ===\n");

const policy = new DiscountPolicy({ threshold: 10000, rate: 0.05 });

const keyboard = new Product("A-1", "Клавиатура", 3000);
const mouse = new Product("A-2", "Мышь", 1500);

const order = new Order({ id: "ORD-1", customerId: "CUST-42", discountPolicy: policy });

order.addItem(keyboard, 2);  // 6000
order.addItem(mouse, 1);     // 1500
order.addItem(keyboard, 1);  // агрегация -> qty=3, 9000

console.log("Позиции заказа:");
for (const item of order.items) {
  console.log(
    `  ${item.product.article}  ${item.product.name}  x${item.qty}  = ${item.subtotal}`
  );
}
console.log(`Сумма:           ${order.total}`);
console.log(`Сумма со скидкой:${order.discountedTotal}\n`);

console.log("=== Пример 2: удаление позиции ===\n");

order.removeItem("A-2");
console.log("После удаления A-2:");
console.log(`  Позиций: ${order.items.length}`);
console.log(`  Сумма:   ${order.total}`);
console.log(`  Со скидкой: ${order.discountedTotal}\n`);

console.log("=== Пример 3: изменение количества ===\n");

const item = order.items[0];
item.decrease(2); // 3 -> 1
console.log(`После decrease(2): qty=${item.qty}, сумма=${order.total}\n`);

console.log("=== Пример 4: агрегация одинаковых товаров ===\n");

order.addItem(keyboard, 3); // 1 + 3 = 4
console.log(`После addItem(keyboard, 3): qty=${item.qty}, сумма=${order.total}`);
