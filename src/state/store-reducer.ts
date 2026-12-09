import type { StoreAction, StoreState } from "./store.types";

export const initialStoreState: StoreState = { basket: [], user: null };

export const storeReducer = (state: StoreState, action: StoreAction): StoreState => {
  switch (action.type) {
    case "addToBasket":
      return { ...state, basket: [...state.basket, action.productId] };
    case "removeFromBasket":
      return { ...state, basket: state.basket.filter((_, index) => index !== action.index) };
    case "emptyBasket":
      return { ...state, basket: [] };
    case "setUser":
      return { ...state, user: action.user };
  }
};
