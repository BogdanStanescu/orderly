import { describe, expect, it } from "vitest";
import { initialStoreState, storeReducer } from "../src/state/store-reducer";

describe("storeReducer", () => {
  const withBasket = { ...initialStoreState, basket: ["enamel-mug", "sunglasses", "enamel-mug"] };

  it("adds a product to the end of the basket", () => {
    expect(storeReducer(initialStoreState, { type: "addToBasket", productId: "smartwatch" }).basket).toEqual(["smartwatch"]);
  });

  it("removes only the item at the given position, keeping the duplicate", () => {
    expect(storeReducer(withBasket, { type: "removeFromBasket", index: 0 }).basket).toEqual(["sunglasses", "enamel-mug"]);
  });

  it("empties the basket after a payment", () => {
    expect(storeReducer(withBasket, { type: "emptyBasket" }).basket).toEqual([]);
  });

  it("stores and clears the signed-in user", () => {
    const user = { id: "user-1", email: "shopper@example.com" };
    const signedIn = storeReducer(initialStoreState, { type: "setUser", user });

    expect(signedIn.user).toEqual(user);
    expect(storeReducer(signedIn, { type: "setUser", user: null }).user).toBeNull();
  });
});
