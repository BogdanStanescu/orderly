import type { Dispatch, ReactNode } from "react";

export interface SignedInUser {
  id: string;
  email: string;
}

export interface StoreState {
  // Product IDs, one entry per item, so the same product can be added twice.
  basket: string[];
  user: SignedInUser | null;
}

export type StoreAction =
  | { type: "addToBasket"; productId: string }
  | { type: "removeOneFromBasket"; productId: string }
  | { type: "removeProductFromBasket"; productId: string }
  | { type: "emptyBasket" }
  | { type: "setUser"; user: SignedInUser | null };

export interface StoreContextValue {
  state: StoreState;
  dispatch: Dispatch<StoreAction>;
}

export interface StoreProviderProps {
  children: ReactNode;
}
