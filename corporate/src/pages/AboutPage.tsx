import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function AboutPage() {
  return (
    <>
      <Seo title={pages.about.title} description={pages.about.description} path={pages.about.path} />
      <PageHeader title="About" />
      <Section tone="paper">
        <div className="max-w-3xl space-y-5 text-base leading-8 text-muted">
          <p>
            HDA Innovations is an independent technology consulting and software development
            business based in Atlanta, Georgia.
          </p>
          <p>
            We focus on building practical software solutions that simplify business operations,
            improve efficiency and solve real-world challenges.
          </p>
          <p>
            Our approach combines product thinking, modern cloud architecture, artificial
            intelligence and hands-on software development to turn ideas into functional, scalable
            solutions.
          </p>
        </div>
      </Section>
    </>
  );
}
