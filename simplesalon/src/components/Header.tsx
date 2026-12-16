import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { primaryNav } from "../content/pages.ts";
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-foam/95 backdrop-blur">
      <Container className="flex h-[4.75rem] items-center justify-between gap-6">
        <NavLink to="/" aria-label="Simple Salon, overview" className="shrink-0">
          <Logo />
        </NavLink>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-ink md:hidden"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <nav
          id="site-navigation"
          aria-label="Primary"
          className={open ? "block" : "hidden md:block"}
        >
          <ul className="absolute inset-x-0 top-[4.75rem] flex flex-col gap-1 border-b border-line bg-foam px-6 py-4 md:static md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0">
            {primaryNav.map((item) => (
              <li key={item.label}>
                {item.to.includes("#") ? (
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm text-muted transition-colors duration-200 hover:text-ink md:py-0"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-2 text-sm transition-colors duration-200 md:py-0 ${
                        isActive ? "text-sage" : "text-muted hover:text-ink"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
