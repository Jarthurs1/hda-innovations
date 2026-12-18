import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { Container } from "./Container.tsx";

const copyrightYear = new Date().getFullYear();

const linkClass = "transition-colors duration-200 hover:text-foam";

export function Footer() {
  return (
    <footer className="bg-sage-deep text-sage-soft">
      <Container className="flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between md:h-[100px] md:py-0">
        <p>© {copyrightYear} {site.developerName}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link to={pages.privacy.path} className={linkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <Link to={pages.terms.path} className={linkClass}>
                Terms
              </Link>
            </li>
            <li>
              <a href={`${site.corporateOrigin}/contact`} className={linkClass}>
                Contact
              </a>
            </li>
            <li>
              <a href={`${site.corporateOrigin}/`} className={linkClass}>
                ← Back to HDA Innovations
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
