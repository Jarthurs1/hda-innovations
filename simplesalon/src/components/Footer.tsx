import { Link } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { pageList } from "../content/pages.ts";
import { Container } from "./Container.tsx";
import { Logo } from "./Logo.tsx";

const copyrightYear = new Date().getFullYear();

const policyLinks = pageList.filter((page) => page.path !== "/");

export function Footer() {
  return (
    <footer className="bg-sage-deep text-sage-soft">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-6">
            Scheduling for independent stylists. Developed by {site.developerName} in{" "}
            {locationLabel}.
          </p>
          {site.legalEntityPending ? (
            <p className="mt-4 max-w-sm text-xs leading-5">
              {site.legalEntityName} is the public brand until company formation is complete.
            </p>
          ) : null}
        </div>
        <nav aria-label="Footer">
          <p className="text-xs tracking-[0.16em] text-foam uppercase">Visit</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-foam">
                Overview
              </Link>
            </li>
            <li>
              <Link to="/#how-it-works" className="hover:text-foam">
                How it works
              </Link>
            </li>
            <li>
              <Link to="/#questions" className="hover:text-foam">
                Questions
              </Link>
            </li>
            <li>
              <Link to="/#support" className="hover:text-foam">
                Support
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Policies">
          <p className="text-xs tracking-[0.16em] text-foam uppercase">Policies</p>
          <ul className="mt-4 space-y-2 text-sm">
            {policyLinks.map((page) => (
              <li key={page.path}>
                <Link to={page.path} className="hover:text-foam">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-xs">
          © {copyrightYear} {site.developerName}. {site.productName} is under
          development.
        </Container>
      </div>
    </footer>
  );
}
