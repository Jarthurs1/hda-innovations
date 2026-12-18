import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";
import { JsonLd } from "./JsonLd.tsx";

export function Layout() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const contact = pathname === "/contact";

  return (
    <div
      className={
        home
          ? "flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden"
          : contact
            ? "flex min-h-dvh flex-col"
            : "flex min-h-screen flex-col"
      }
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-navy-900"
      >
        Skip to content
      </a>
      <div className="h-1 shrink-0 bg-navy-900" aria-hidden="true" />
      <Header />
      <main
        id="main"
        className={home ? "flex min-h-0 flex-1 flex-col" : "flex flex-1 flex-col bg-paper"}
      >
        <Outlet />
      </main>
      <Footer />
      <JsonLd />
    </div>
  );
}
