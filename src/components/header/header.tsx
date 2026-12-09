import { Package, ShoppingBasket } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/hooks/use-store";
import { Logo } from "@/components/logo/logo";
import { HeaderAccount } from "./header-account";
import { HeaderSearch } from "./header-search";

const NAVIGATION_LINK_CLASS_NAME =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-surface";

export const Header = () => {
  const { state } = useStore();

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Logo />
        <HeaderSearch />

        <nav className="ml-auto flex items-center gap-1">
          <HeaderAccount />

          <Link to={ROUTES.orders} className={NAVIGATION_LINK_CLASS_NAME}>
            <Package aria-hidden className="size-4" />
            <span className="hidden md:inline">Orders</span>
          </Link>

          <Link
            to={ROUTES.basket}
            className={`${NAVIGATION_LINK_CLASS_NAME} bg-brand-50 text-brand-800 hover:bg-brand-100`}
          >
            <ShoppingBasket aria-hidden className="size-4" />
            <span className="sr-only">Basket,</span>
            {state.basket.length}
            <span className="sr-only">items</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
