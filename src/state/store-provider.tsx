import { useReducer } from "react";
import { StoreContext } from "./store-context";
import { initialStoreState, storeReducer } from "./store-reducer";
import type { StoreProviderProps } from "./store.types";

export const StoreProvider = ({ children }: StoreProviderProps) => {
  const [state, dispatch] = useReducer(storeReducer, initialStoreState);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};
