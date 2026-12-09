import { describe, expect, it } from "vitest";
import { InvalidOrderError, priceOrder } from "../src/lib/price-order";

describe("priceOrder", () => {
  it("adds up catalog prices, counting a product once per time it was added", () => {
    expect(priceOrder(["enamel-mug", "enamel-mug", "sunglasses"])).toBe(
      1200 + 1200 + 3900,
    );
  });

  it("rejects an empty basket", () => {
    expect(() => priceOrder([])).toThrow(InvalidOrderError);
  });

  it("rejects a product that isn't in the catalog", () => {
    expect(() => priceOrder(["enamel-mug", "free-laptop"])).toThrow(
      'There\'s no product with the ID "free-laptop".',
    );
  });
});
