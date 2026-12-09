import { Outlet } from "react-router-dom";
import { Header } from "@/components/header/header";

export const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <Header />

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="border-t border-line bg-white py-6 text-center text-sm text-muted">
      Orderly is a demo store. Payments run in Stripe test mode, and the photos come from Unsplash via Wikimedia Commons.
    </footer>
  </div>
);
