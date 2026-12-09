import { groupItems } from "@/lib/group-items";
import { useBasketProducts } from "./use-basket-products";

// One line per product in the basket, with how many of it there are.
export const useBasketLines = () =>
  groupItems(useBasketProducts(), (product) => product.id);
