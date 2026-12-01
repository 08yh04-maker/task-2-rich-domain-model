// Value object: неизменяемый товар.
// Инварианты проверяются в конструкторе, после — объект заморожен.

class Product {
  constructor(article, name, price) {
    if (!article || typeof article !== "string") {
      throw new Error("Product: article must be a non-empty string");
    }
    if (!name || typeof name !== "string") {
      throw new Error("Product: name must be a non-empty string");
    }
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
      throw new Error("Product: price must be a positive number");
    }

    this.article = article;
    this.name = name;
    this.price = price;

    Object.freeze(this);
  }
}

module.exports = { Product };
