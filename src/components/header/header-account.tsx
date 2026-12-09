import { signOut } from "firebase/auth";
import { LogIn, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/hooks/use-store";
import { auth } from "@/lib/firebase";

const ACCOUNT_LINK_CLASS_NAME =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-surface";

export const HeaderAccount = () => {
  const { state } = useStore();

  if (!state.user) {
    return (
      <Link to={ROUTES.login} className={ACCOUNT_LINK_CLASS_NAME}>
        <LogIn aria-hidden className="size-4" />
        Sign in
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => signOut(auth)}
      className={ACCOUNT_LINK_CLASS_NAME}
      title={state.user.email}
    >
      <LogOut aria-hidden className="size-4" />
      Sign out
    </button>
  );
};
