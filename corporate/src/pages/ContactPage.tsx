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
      <PageHeader title="Contact" />
      <Section containerClassName="py-8 md:py-10">
        <ContactPanel />
      </Section>
    </>
  );
}
