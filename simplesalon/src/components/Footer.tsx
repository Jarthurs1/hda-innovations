import { Link } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { pageList, pages } from "../content/pages.ts";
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
            Scheduling for independent stylists. Developed by{" "}
            <a href={site.corporateOrigin} className="hover:text-foam">
              {site.developerName}
            </a>{" "}
            in {locationLabel}.
          </p>
          <p className="mt-5 text-sm">
            <span className="block text-xs tracking-[0.16em] text-foam uppercase">Support</span>
            <a href={`mailto:${site.supportEmail}`} className="mt-2 inline-block hover:text-foam">
              {site.supportEmail}
            </a>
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
              <Link to={pages.sms.path} className="hover:text-foam">
                SMS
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
