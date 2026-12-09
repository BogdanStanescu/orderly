import { Outlet } from "react-router-dom";
import { AUTHOR } from "@/constants/author";
import { Header } from "@/components/header/header";

export const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <Header />

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="flex flex-col gap-2 border-t border-line bg-white px-4 py-6 text-center text-sm text-muted">
      <p>
        Crafted with <span aria-label="love">❤️</span> by{" "}
        <a href={AUTHOR.linkedinUrl} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-brand-700 hover:underline">
          {AUTHOR.name}
        </a>
      </p>
      <p className="text-xs">
        Orderly is a demo store. Payments run in Stripe test mode, and the photos come from Unsplash via Wikimedia Commons.
      </p>
    </footer>
  </div>
);
