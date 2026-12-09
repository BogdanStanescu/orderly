import { describe, expect, it } from "vitest";
import { initialStoreState, storeReducer } from "../src/state/store-reducer";

describe("storeReducer", () => {
  const withBasket = {
    ...initialStoreState,
    basket: ["enamel-mug", "sunglasses", "enamel-mug"],
  };

  it("adds a product to the end of the basket", () => {
    expect(
      storeReducer(initialStoreState, {
        type: "addToBasket",
        productId: "smartwatch",
      }).basket,
    ).toEqual(["smartwatch"]);
  });

  it("removes one of a product, keeping the rest of that product", () => {
    expect(
      storeReducer(withBasket, {
        type: "removeOneFromBasket",
        productId: "enamel-mug",
      }).basket,
    ).toEqual(["enamel-mug", "sunglasses"]);
  });

  it("never goes below zero: removing one of a product that isn't in the basket changes nothing", () => {
    const emptied = storeReducer(
      storeReducer(withBasket, {
        type: "removeProductFromBasket",
        productId: "sunglasses",
      }),
      { type: "removeOneFromBasket", productId: "sunglasses" },
    );
    expect(emptied.basket).toEqual(["enamel-mug", "enamel-mug"]);
  });

  it("removes every one of a product", () => {
    expect(
      storeReducer(withBasket, {
        type: "removeProductFromBasket",
        productId: "enamel-mug",
      }).basket,
    ).toEqual(["sunglasses"]);
  });

  it("empties the basket after a payment", () => {
    expect(storeReducer(withBasket, { type: "emptyBasket" }).basket).toEqual(
      [],
    );
  });

  it("stores and clears the signed-in user", () => {
    const user = { id: "user-1", email: "shopper@example.com" };
    const signedIn = storeReducer(initialStoreState, { type: "setUser", user });

    expect(signedIn.user).toEqual(user);
    expect(
      storeReducer(signedIn, { type: "setUser", user: null }).user,
    ).toBeNull();
  });
});
