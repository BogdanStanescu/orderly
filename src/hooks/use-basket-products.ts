import { compact } from "lodash-es";
import { findProduct } from "@/lib/catalog";
import { useStore } from "./use-store";

export const useBasketProducts = () => {
  const { state } = useStore();

  return compact(state.basket.map(findProduct));
};
