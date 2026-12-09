import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "@/lib/firebase";
import { useStore } from "./use-store";

// Keeps the signed-in user in the store for as long as the app is open.
export const useAuthListener = () => {
  const { dispatch } = useStore();

  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) =>
        dispatch({
          type: "setUser",
          user: firebaseUser
            ? { id: firebaseUser.uid, email: firebaseUser.email ?? "" }
            : null,
        }),
      ),
    [dispatch],
  );
};
