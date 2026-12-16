import type { ReactNode } from "react";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { publicationChecks } from "../content/publication.ts";
import { ConfirmList } from "../components/ConfirmList.tsx";
import { DraftNotice } from "../components/DraftNotice.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function TermsPage() {
  return (
    <>
      <Seo title={pages.terms.title} description={pages.terms.description} path={pages.terms.path} />
      <PageHeader
        eyebrow="Terms of use"
        title="Terms of use"
        lede={`Working draft for visitors to the ${site.brandName} website. Last updated December 16, 2026.`}
      />
      <Section tone="white">
        <div className="max-w-3xl space-y-10 text-sm leading-7 text-muted">
          <DraftNotice>
            These terms are a working draft. Have them reviewed, and update the legal entity name,
            before the site is published or relied on as a contract.
          </DraftNotice>
          <TermsBlock title="About these terms">
            <p>
              These terms cover use of the public {site.brandName} website. {site.brandName} is an
              independent software company being established in {locationLabel}.
              {site.legalEntityPending
                ? ` ${site.legalEntityName} is the brand name until the registered legal name is available.`
                : ` The legal entity is ${site.legalEntityName}.`}
            </p>
          </TermsBlock>
          <TermsBlock title="Using this website">
            <p>
              The site describes services and a product under development. You may read it for
              general information. You may not misuse it, attempt to break it, or present it as
              your own.
            </p>
          </TermsBlock>
          <TermsBlock title="No client relationship">
            <p>
              Visiting the site, or reading a service description, does not create a consulting
              engagement, a software development contract, or a client relationship. An engagement
              begins only when both sides agree in a separate writing.
            </p>
          </TermsBlock>
          <TermsBlock title="Products under development">
            <p>
              {site.product.name} is under development. Descriptions on this site are not a promise
              that a feature is available, and they are not an offer to sell a specific package.
              The product website, when published, will live separately at {site.product.host}.
            </p>
          </TermsBlock>
          <TermsBlock title="Intellectual property">
            <p>
              The site design, writing, and brand mark belong to {site.brandName} unless a page
              says otherwise. You may not copy them for your own commercial site.
            </p>
          </TermsBlock>
          <TermsBlock title="Disclaimer">
            <p>
              Information on this site is general. It is not legal, financial, or professional
              advice. The site is provided as a source of company information. Draft legal pages
              should not be treated as finished legal documents.
            </p>
          </TermsBlock>
          <TermsBlock title="Liability">
            <p>
              To the extent the law allows, and subject to counsel review before publication,{" "}
              {site.brandName} is not liable for damages arising only from use of this informational
              website. This sentence is a draft. Do not treat it as a finished limitation of
              liability.
            </p>
          </TermsBlock>
          <TermsBlock title="Changes">
            <p>
              These terms can be updated as the company is formed and as the site changes. The date
              at the top of the page will change with a revision.
            </p>
          </TermsBlock>
          <TermsBlock title="Confirm before publication">
            <ConfirmList items={publicationChecks} />
          </TermsBlock>
        </div>
      </Section>
    </>
  );
}

function TermsBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-navy-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
