// Правило скидки: если сумма больше порога — применяется ставка.
// Параметризуется, поэтому Order не знает конкретных чисел.

class DiscountPolicy {
  constructor({ threshold, rate }) {
    if (typeof threshold !== "number" || threshold < 0) {
      throw new Error("DiscountPolicy: threshold must be >= 0");
    }
    if (typeof rate !== "number" || rate < 0 || rate > 1) {
      throw new Error("DiscountPolicy: rate must be between 0 and 1");
    }
    this.threshold = threshold;
    this.rate = rate;
    Object.freeze(this);
  }

  apply(total) {
    return total > this.threshold ? total * (1 - this.rate) : total;
  }
}

module.exports = { DiscountPolicy };
