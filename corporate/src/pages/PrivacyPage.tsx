import type { ReactNode } from "react";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function PrivacyPage() {
  return (
    <>
      <Seo
        title={pages.privacy.title}
        description={pages.privacy.description}
        path={pages.privacy.path}
      />
      <PageHeader
        eyebrow="Privacy policy"
        title="Privacy policy"
        lede={`How the ${site.brandName} website handles information. Last updated December 16, 2026.`}
      />
      <Section tone="white">
        <div className="max-w-3xl space-y-10 text-sm leading-7 text-muted">
          <PolicyBlock title="Who this covers">
            <p>
              This policy describes the public website of {site.brandName}, an independent
              technology consulting and software development business in {locationLabel}.
            </p>
          </PolicyBlock>
          <PolicyBlock title="Information this website collects">
            <p>
              The site has no accounts and no analytics cookies. You can read every page without
              submitting personal information. The contact form asks for your name, email, optional
              company, area of interest, and message. Do not send sensitive personal information
              through the form.
            </p>
          </PolicyBlock>
          <PolicyBlock title="Hosting">
            <p>
              The site is hosted on AWS Amplify. The host may keep standard technical logs such as
              IP address, browser type, and the page requested. Those logs support operation of the
              website. They are not a marketing list.
            </p>
          </PolicyBlock>
          <PolicyBlock title="How information is used">
            <p>
              An inquiry submitted on the contact page is emailed to {site.email}. The visitor
              address is used only as the reply address. This website does not keep a database of
              inquiries. A message sent directly to {site.email} is used to respond to that
              message.
            </p>
          </PolicyBlock>
          <PolicyBlock title="Sharing">
            <p>
              We do not sell personal information. This corporate website does not collect mobile
              opt-in information. Simple Salon’s appointment-messaging program, including its SMS
              privacy and consent terms, is described on the product website.
            </p>
          </PolicyBlock>
          <PolicyBlock title="Contact">
            <p>
              Questions about this policy can be sent to {site.email}. The company location is{" "}
              {locationLabel}.
            </p>
          </PolicyBlock>
        </div>
      </Section>
    </>
  );
}

function PolicyBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-navy-900">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
