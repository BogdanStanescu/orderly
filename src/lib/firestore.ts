import { getFirestore } from "firebase/firestore";
import { firebaseApp } from "./firebase";

// Kept apart from auth so only the orders and checkout pages download Firestore.
export const database = getFirestore(firebaseApp);
