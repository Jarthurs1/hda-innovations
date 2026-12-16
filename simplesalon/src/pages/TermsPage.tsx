import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { DraftNotice } from "../components/DraftNotice.tsx";
import { Container } from "../components/Container.tsx";
import { Seo } from "../components/Seo.tsx";

export function TermsPage() {
  return (
    <>
      <Seo title={pages.terms.title} description={pages.terms.description} path={pages.terms.path} />
      <header className="border-b border-line bg-foam">
        <Container className="py-16">
          <p className="text-xs tracking-[0.16em] text-sage uppercase">Terms of use</p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-ink md:text-5xl">Terms of use</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Working draft for the Simple Salon website. Last updated December 16, 2026.
          </p>
        </Container>
      </header>
      <Container className="py-14">
        <div className="max-w-3xl space-y-8 text-sm leading-7 text-muted">
        <DraftNotice>
          These terms cover the public website. They are a draft and should be reviewed before
          publication. Appointment-message terms are on a separate page because that program is not
          operational.
        </DraftNotice>
        <section>
          <h2 className="font-serif text-2xl text-ink">The website</h2>
          <p className="mt-3">
            This site describes {site.productName}, developed by {site.developerName} in{" "}
            {locationLabel}. Reading it does not create an account, an appointment, or a contract.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">The application</h2>
          <p className="mt-3">
            Simple Salon is under development. Nothing on this website schedules an appointment or
            sends a text message. Descriptions of planned features are not a promise that those
            features are available.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Messaging terms</h2>
          <p className="mt-3">
            The planned appointment-message program has its own SMS terms. Those terms apply only if
            and when that program is offered. They are not in effect today.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Intellectual property</h2>
          <p className="mt-3">
            The Simple Salon name, this writing, and the site design belong to {site.developerName}
            {site.legalEntityPending ? " under that brand until the registered legal name is set" : ""}.
          </p>
        </section>
        </div>
      </Container>
    </>
  );
}
