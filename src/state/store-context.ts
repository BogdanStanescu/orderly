import { createContext } from "react";
import type { StoreContextValue } from "./store.types";

export const StoreContext = createContext<StoreContextValue | null>(null);
