import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

export const Logo = () => (
  <Link
    to={ROUTES.home}
    className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight"
  >
    <span className="flex size-8 items-center justify-center rounded-lg bg-brand-700 text-white">
      <ShoppingBag aria-hidden className="size-4" />
    </span>
    Orderly
  </Link>
);
