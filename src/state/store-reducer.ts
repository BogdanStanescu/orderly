import { findLastIndex } from "lodash-es";
import type { StoreAction, StoreState } from "./store.types";

export const initialStoreState: StoreState = { basket: [], user: null };

export const storeReducer = (
  state: StoreState,
  action: StoreAction,
): StoreState => {
  switch (action.type) {
    case "addToBasket":
      return { ...state, basket: [...state.basket, action.productId] };
    case "removeOneFromBasket": {
      const lastIndex = findLastIndex(
        state.basket,
        (productId) => productId === action.productId,
      );
      return {
        ...state,
        basket: state.basket.filter((_, index) => index !== lastIndex),
      };
    }
    case "removeProductFromBasket":
      return {
        ...state,
        basket: state.basket.filter(
          (productId) => productId !== action.productId,
        ),
      };
    case "emptyBasket":
      return { ...state, basket: [] };
    case "setUser":
      return { ...state, user: action.user };
  }
};
