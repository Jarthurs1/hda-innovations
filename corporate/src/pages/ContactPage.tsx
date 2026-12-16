import { pages } from "../content/pages.ts";
import { ContactPanel } from "../components/ContactPanel.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function ContactPage() {
  return (
    <>
      <Seo
        title={pages.contact.title}
        description={pages.contact.description}
        path={pages.contact.path}
      />
      <PageHeader
        eyebrow="Contact"
        title="Start with the problem, not a form."
        lede="When the mailbox is active, a short note is enough: what you are trying to simplify, the timing you have in mind, and how you prefer to be reached."
      />
      <Section tone="white">
        <ContactPanel showHeading={false} />
      </Section>
    </>
  );
}
