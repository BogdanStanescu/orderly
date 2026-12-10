import { Outlet } from "react-router-dom";
import { AUTHOR } from "@/constants/author";
import { DemoBanner } from "@/components/demo-banner/demo-banner";
import { Header } from "@/components/header/header";

export const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <DemoBanner />
    <Header />

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="border-t border-line bg-white px-4 py-6 text-center text-sm text-muted">
      Crafted with{" "}
      <span role="img" aria-label="love">
        ❤️
      </span>{" "}
      by{" "}
      <a
        href={AUTHOR.portfolioUrl}
        target="_blank"
        rel="noopener"
        className="font-semibold text-ink hover:text-brand-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        {AUTHOR.name}
      </a>
    </footer>
  </div>
);
