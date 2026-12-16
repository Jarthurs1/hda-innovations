import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

const focus = [
  "Software Development",
  "Technology Consulting",
  "Cloud Solutions",
  "AI & Automation",
];

export function AboutPage() {
  return (
    <>
      <Seo title={pages.about.title} description={pages.about.description} path={pages.about.path} />
      <PageHeader
        eyebrow="About"
        title="An independent technology business in Atlanta."
        lede="Technology consulting and software development for practical business operations."
      />
      <Section tone="paper">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl space-y-5 text-base leading-8 text-muted">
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
          <aside className="h-fit border border-line bg-white p-8">
            <h2 className="font-serif text-2xl text-navy-900">{site.brandName}</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Location</dt>
                <dd className="mt-1 text-navy-900">{locationLabel}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Focus</dt>
                <dd className="mt-3">
                  <ul className="space-y-2">
                    {focus.map((item) => (
                      <li key={item} className="border-l border-brand pl-4 text-navy-900">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
