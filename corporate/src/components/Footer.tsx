import { Link } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { Container } from "./Container.tsx";
import { EmailAddress } from "./EmailAddress.tsx";

const copyrightYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="shrink-0 border-t border-white/10 bg-navy-950 text-mist">
      <Container className="flex flex-col gap-3 py-4 text-xs sm:flex-row sm:items-center sm:justify-between lg:h-14 lg:py-0">
        <p>
          © {copyrightYear} {site.legalEntityName}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>{locationLabel}</li>
          <li>
            <EmailAddress address={site.email} configured={site.emailConfigured} />
          </li>
          <li>
            <Link to={pages.privacy.path} className="transition-colors duration-200 hover:text-white">
              Privacy
            </Link>
          </li>
          <li>
            <Link to={pages.terms.path} className="transition-colors duration-200 hover:text-white">
              Terms
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
