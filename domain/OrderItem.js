const { Product } = require("./Product");

// Товарная позиция: товар + количество.
// Инвариант: 1 <= qty <= 5. Позиция сама следит за этим.

const MIN_QTY = 1;
const MAX_QTY = 5;

class OrderItem {
  constructor(product, qty) {
    if (!(product instanceof Product)) {
      throw new Error("OrderItem: product must be an instance of Product");
    }
    if (!Number.isInteger(qty)) {
      throw new Error("OrderItem: qty must be an integer");
    }
    if (qty < MIN_QTY || qty > MAX_QTY) {
      throw new Error(
        `OrderItem: qty must be between ${MIN_QTY} and ${MAX_QTY}`
      );
    }
    this._product = product;
    this._qty = qty;
  }

  get product() { return this._product; }
  get qty() { return this._qty; }

  get subtotal() {
    return this._product.price * this._qty;
  }

  increase(by = 1) {
    this.changeQty(this._qty + by);
  }

  decrease(by = 1) {
    this.changeQty(this._qty - by);
  }

  changeQty(nextQty) {
    if (!Number.isInteger(nextQty)) {
      throw new Error("OrderItem: qty must be an integer");
    }
    if (nextQty < MIN_QTY || nextQty > MAX_QTY) {
      throw new Error(
        `OrderItem: qty must be between ${MIN_QTY} and ${MAX_QTY}`
      );
    }
    this._qty = nextQty;
  }
}

OrderItem.MIN_QTY = MIN_QTY;
OrderItem.MAX_QTY = MAX_QTY;

module.exports = { OrderItem };
