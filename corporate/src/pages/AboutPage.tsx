import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function AboutPage() {
  return (
    <>
      <Seo title={pages.about.title} description={pages.about.description} path={pages.about.path} />
      <PageHeader
        eyebrow="About"
        title="An independent software company in Atlanta."
        lede="HDA Innovations is being established to develop software products, provide technology consulting, and build cloud-based and AI-enabled business solutions."
      />
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl space-y-5 text-base leading-8 text-muted">
            <p>
              The company is independent. It is based in {locationLabel}. The work is software
              development and technology consulting for businesses that want a system to match a
              real operation, not a generic package with the name changed.
            </p>
            <p>
              {site.product.name} is the first product under development. It is a scheduling and
              appointment management application for independent hair stylists. Other product ideas
              are not listed here until there is something real to describe.
            </p>
            <p>
              This website does not publish customer names, testimonials, headcount, revenue,
              certifications, partnerships, or completed commercial engagements. Those claims will
              wait until they are true and appropriate to share.
            </p>
          </div>
          <aside className="h-fit border border-line bg-white p-8">
            <h2 className="font-serif text-2xl text-navy-900">Company</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Public name</dt>
                <dd className="mt-1 text-navy-900">{site.brandName}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Legal name</dt>
                <dd className="mt-1 leading-6 text-navy-900">
                  {site.legalEntityPending
                    ? `${site.legalEntityName} is used until formation is complete. The registered name is configurable.`
                    : site.legalEntityName}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Location</dt>
                <dd className="mt-1 text-navy-900">{locationLabel}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
