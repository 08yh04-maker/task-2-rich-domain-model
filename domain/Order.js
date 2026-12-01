const { Product } = require("./Product");
const { OrderItem } = require("./OrderItem");
const { DiscountPolicy } = require("./DiscountPolicy");

// Корень агрегата. Снаружи нельзя добавить позицию в обход правил.
// Правила:
//  - не более 10 товарных позиций;
//  - в позиции 1..5 единиц (контролирует OrderItem);
//  - одинаковый товар агрегируется в одну позицию;
//  - скидка — через DiscountPolicy.

const MAX_ITEMS = 10;

class Order {
  constructor({ id, customerId, discountPolicy }) {
    if (!id || typeof id !== "string") {
      throw new Error("Order: id must be a non-empty string");
    }
    if (!customerId || typeof customerId !== "string") {
      throw new Error("Order: customerId must be a non-empty string");
    }
    if (!(discountPolicy instanceof DiscountPolicy)) {
      throw new Error("Order: discountPolicy must be an instance of DiscountPolicy");
    }
    this._id = id;
    this._customerId = customerId;
    this._discountPolicy = discountPolicy;
    this._items = new Map(); // article -> OrderItem
  }

  get id() { return this._id; }
  get customerId() { return this._customerId; }

  // Отдаём копию, чтобы снаружи не мутировали внутренний список
  get items() { return Array.from(this._items.values()); }

  get total() {
    return this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }

  get discountedTotal() {
    return this._discountPolicy.apply(this.total);
  }

  addItem(product, qty = 1) {
    if (!(product instanceof Product)) {
      throw new Error("Order.addItem: product must be an instance of Product");
    }

    const existing = this._items.get(product.article);

    if (existing) {
      // Агрегируем: увеличиваем количество в существующей позиции
      existing.increase(qty);
      return existing;
    }

    if (this._items.size >= MAX_ITEMS) {
      throw new Error(
        `Order: cannot contain more than ${MAX_ITEMS} order items`
      );
    }

    const item = new OrderItem(product, qty);
    this._items.set(product.article, item);
    return item;
  }

  removeItem(article) {
    if (!this._items.has(article)) {
      throw new Error(`Order.removeItem: no item with article ${article}`);
    }
    this._items.delete(article);
  }

  removeProduct(product) {
    if (!(product instanceof Product)) {
      throw new Error("Order.removeProduct: product must be an instance of Product");
    }
    this.removeItem(product.article);
  }

  hasItem(article) {
    return this._items.has(article);
  }
}

Order.MAX_ITEMS = MAX_ITEMS;

module.exports = { Order };
