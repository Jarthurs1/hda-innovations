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
        title="Tell us what you are trying to simplify."
        lede="A short note is enough. We read every inquiry sent from this page."
      />
      <Section tone="white">
        <ContactPanel showHeading={false} />
      </Section>
    </>
  );
}
