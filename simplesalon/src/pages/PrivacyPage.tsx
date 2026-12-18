import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { Container } from "../components/Container.tsx";
import { Seo } from "../components/Seo.tsx";

export function PrivacyPage() {
  return (
    <>
      <Seo title={pages.privacy.title} description={pages.privacy.description} path={pages.privacy.path} />
      <header className="border-b border-line bg-foam">
        <Container className="py-11 md:py-[3.2rem]">
          <p className="text-xs tracking-[0.16em] text-sage uppercase">Privacy policy</p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-ink md:text-5xl">Privacy policy</h1>
        </Container>
      </header>
      <Container className="py-11">
        <div className="max-w-3xl space-y-4 text-sm leading-7 text-muted">
          <p>
            The Simple Salon website follows the{" "}
            <a
              href={`${site.corporateOrigin}/privacy`}
              className="text-sage underline underline-offset-4"
            >
              HDA Innovations LLC privacy policy
            </a>
            .
          </p>
          <p>
            Appointment messaging has its own{" "}
            <Link to={pages.smsPrivacy.path} className="text-sage underline underline-offset-4">
              SMS Privacy Policy
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
