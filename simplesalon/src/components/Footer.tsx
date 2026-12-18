import { site } from "../config/site.ts";
import { Container } from "./Container.tsx";

const copyrightYear = new Date().getFullYear();

const linkClass = "transition-colors duration-200 hover:text-foam";

export function Footer() {
  return (
    <footer className="bg-sage-deep text-sage-soft">
      <Container className="flex flex-col gap-3 py-3 text-sm sm:flex-row sm:items-center sm:justify-between lg:h-14 lg:py-0">
        <p>© {copyrightYear} {site.legalEntityName}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <a href={`${site.corporateOrigin}/privacy`} className={linkClass}>
                Privacy
              </a>
            </li>
            <li>
              <a href={`${site.corporateOrigin}/terms`} className={linkClass}>
                Terms
              </a>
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
