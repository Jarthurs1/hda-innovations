import type { ReactNode } from "react";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { publicationChecks } from "../content/publication.ts";
import { ConfirmList } from "../components/ConfirmList.tsx";
import { DraftNotice } from "../components/DraftNotice.tsx";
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
        lede={`Working draft for the ${site.brandName} website. Last updated December 16, 2026.`}
      />
      <Section tone="white">
        <div className="max-w-3xl">
          <DraftNotice>
            This is a working draft for a static marketing site. It is not a substitute for legal
            review, and it should be updated with the registered legal entity name before publication.
          </DraftNotice>
          <div className="mt-12 space-y-10 text-sm leading-7 text-muted">
            <PolicyBlock title="Who this covers">
              <p>
                This policy describes the public website of {site.brandName}, an independent
                software company being established in {locationLabel}.{" "}
                {site.legalEntityPending
                  ? `${site.legalEntityName} is the brand name used until company formation is complete.`
                  : `The legal entity is ${site.legalEntityName}.`}
              </p>
            </PolicyBlock>
            <PolicyBlock title="Information this website collects">
              <p>
                The site has no accounts and no analytics cookies. You can read every page without
                submitting personal information. The contact form asks for your name, email,
                optional company, area of interest, and message. Do not send sensitive personal
                information through the form.
              </p>
            </PolicyBlock>
            <PolicyBlock title="Hosting">
              <p>
                When the site is hosted, the hosting provider may keep standard technical logs such
                as IP address, browser type, and the page requested. Those logs are a function of
                hosting. They are not a marketing list. The planned host is AWS Amplify. Logging
                details should be confirmed when hosting is turned on.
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
                We do not sell personal information. We do not share mobile opt-in information,
                because this corporate website does not collect it. Simple Salon’s planned
                appointment-messaging program is described on the separate product website, and that
                program is not operational.
              </p>
            </PolicyBlock>
            <PolicyBlock title="Contact">
              <p>
                Questions about this policy can be sent to {site.email}. The company location for
                public reference is {locationLabel}. A street address is not published on this
                website.
              </p>
            </PolicyBlock>
            <PolicyBlock title="Confirm before publication">
              <ConfirmList items={publicationChecks} />
            </PolicyBlock>
          </div>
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
