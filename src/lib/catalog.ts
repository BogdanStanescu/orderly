import { keyBy } from "lodash-es";
import { products } from "../data/products.js";

const productsById = keyBy(products, "id");

export const findProduct = (productId: string) => productsById[productId];
