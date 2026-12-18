import { Link } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { smsDisclosures } from "../content/sms.ts";
import { DraftNotice } from "../components/DraftNotice.tsx";
import { Container } from "../components/Container.tsx";
import { Seo } from "../components/Seo.tsx";

export function PrivacyPage() {
  return (
    <>
      <Seo title={pages.privacy.title} description={pages.privacy.description} path={pages.privacy.path} />
      <header className="border-b border-line bg-foam">
        <Container className="py-16">
          <p className="text-xs tracking-[0.16em] text-sage uppercase">Privacy policy</p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-ink md:text-5xl">Privacy policy</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Working draft for the Simple Salon website. Last updated December 16, 2026.
          </p>
        </Container>
      </header>
      <Container className="py-14">
        <div className="max-w-3xl space-y-8 text-sm leading-7 text-muted">
        <DraftNotice>
          Have counsel review this draft and replace the brand name with the registered legal entity
          before publication. A street address is intentionally omitted.
        </DraftNotice>
        <section>
          <h2 className="font-serif text-2xl text-ink">Who we are</h2>
          <p className="mt-3">
            {site.productName} is developed by {site.developerName}, an independent software company
            in {locationLabel}. {site.summary}
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">This website</h2>
          <p className="mt-3">
            The product website is informational. It has no accounts, no support form, and no
            analytics cookies in this version. The consent demonstration does not collect or
            transmit personal information.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Appointment messages</h2>
          <p className="mt-3">
            {smsDisclosures.sharing} Text messaging is not currently operational, and carrier
            approval has not been obtained. The{" "}
            <Link to={pages.smsPrivacy.path} className="text-sage underline underline-offset-4">
              SMS privacy policy
            </Link>{" "}
            is the detailed statement for that program.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Contact</h2>
          <p className="mt-3">
            Questions about this website can be sent to{" "}
            <a href={`mailto:${site.supportEmail}`} className="text-sage underline underline-offset-4">
              {site.supportEmail}
            </a>
            . Public location: {locationLabel}.
          </p>
        </section>
        </div>
      </Container>
    </>
  );
}
