import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navPages } from "../content/pages.ts";
import { Container } from "./Container.tsx";
import { Logo } from "./Logo.tsx";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const panelClass = open ? "block" : "hidden md:block";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-warm/95 backdrop-blur">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <NavLink to="/" aria-label="HDA Innovations, home" className="shrink-0">
          <Logo size="large" />
        </NavLink>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-navy-900 md:hidden"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <nav id="site-navigation" aria-label="Primary" className={panelClass}>
          <ul className="absolute inset-x-0 top-[4.5rem] flex flex-col gap-1 border-b border-line bg-warm px-[var(--spacing-page)] py-4 md:static md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0">
            {navPages.map((page) => (
              <li key={page.path}>
                <NavLink
                  to={page.path}
                  end={page.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `relative block py-2 text-sm transition-colors duration-200 md:py-0 ${
                      isActive
                        ? "text-steel after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-steel"
                        : "text-muted hover:text-steel"
                    }`
                  }
                >
                  {page.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
