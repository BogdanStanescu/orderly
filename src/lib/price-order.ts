import { sumBy } from "lodash-es";
import { findProduct } from "./catalog.js";

export class InvalidOrderError extends Error {}

// Prices an order from the catalog. The browser sends only product IDs, so the
// total always comes from here, on the client for display and on the server for
// the charge, and nobody can change a price by editing the request.
export const priceOrder = (productIds: string[]) => {
  if (!productIds.length) {
    throw new InvalidOrderError("The basket is empty.");
  }

  const orderedProducts = productIds.map((productId) => {
    const product = findProduct(productId);

    if (!product) {
      throw new InvalidOrderError(
        `There's no product with the ID "${productId}".`,
      );
    }

    return product;
  });

  return sumBy(orderedProducts, "priceInCents");
};
