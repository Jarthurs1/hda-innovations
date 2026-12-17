import { Link, useLocation } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { navPages, pages } from "../content/pages.ts";
import { Container } from "./Container.tsx";
import { EmailAddress } from "./EmailAddress.tsx";
import { Logo } from "./Logo.tsx";

const copyrightYear = new Date().getFullYear();

export function Footer() {
  const home = useLocation().pathname === "/";

  if (home) {
    return (
      <footer className="shrink-0 border-t border-white/10 bg-navy-950 text-mist">
        <Container className="flex flex-col gap-3 py-4 text-xs sm:flex-row sm:items-center sm:justify-between lg:h-14 lg:py-0">
          <p>
            © {copyrightYear} {site.brandName}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>{locationLabel}</li>
            <li>
              <EmailAddress address={site.email} configured={site.emailConfigured} />
            </li>
            <li>
              <Link to={pages.privacy.path} className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link to={pages.terms.path} className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="bg-navy-950 text-mist">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-mist">
            Independent software development and technology consulting in {locationLabel}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs tracking-[0.16em] text-white uppercase">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navPages.map((page) => (
              <li key={page.path}>
                <Link to={page.path} className="hover:text-white">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs tracking-[0.16em] text-white uppercase">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{locationLabel}</li>
            <li>
              <EmailAddress address={site.email} configured={site.emailConfigured} />
            </li>
            <li>
              <Link to={pages.privacy.path} className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to={pages.terms.path} className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-xs text-mist">
          © {copyrightYear} {site.brandName}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
