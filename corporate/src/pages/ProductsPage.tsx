import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { ProductSketch } from "../components/ProductSketch.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

const points = [
  "Scheduling and appointment records for an independent stylist",
  "A calendar for the working day",
  "Client details kept with the stylist",
  "A planned path for appointment reminders, confirmations, and rescheduling notices once messaging is available",
];

export function ProductsPage() {
  return (
    <>
      <Seo
        title={pages.products.title}
        description={pages.products.description}
        path={pages.products.path}
      />
      <PageHeader
        eyebrow="Products"
        title="Simple Salon is the first product."
        lede="A scheduling and appointment management application for independent hair stylists. It is under development, and it is the only product listed here."
      />
      <Section tone="paper">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex border border-line bg-white px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-navy-800 uppercase">
              {site.product.status}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
              Simple Salon is being built so a stylist working on their own can keep appointments
              in one place, with less administration around the day. The public product website
              describes that product. It is not the scheduling application, and this corporate
              site does not provide booking.
            </p>
            <ul className="mt-8 space-y-3">
              {points.map((point) => (
                <li key={point} className="border-l border-brand pl-4 text-sm leading-6 text-ink">
                  {point}
                </li>
              ))}
            </ul>
            <dl className="mt-10 grid gap-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Planned address</dt>
                <dd className="mt-2 text-navy-900">{site.product.host}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">Developed by</dt>
                <dd className="mt-2 text-navy-900">{site.brandName}</dd>
              </div>
            </dl>
            <a
              href={site.product.previewPath}
              className="mt-8 inline-flex items-center bg-navy-900 px-5 py-2.5 text-sm text-white transition-colors duration-200 hover:bg-navy-800"
            >
              Open the Simple Salon website
            </a>
            <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">
              The planned hostname stays as text until that domain is published. Capabilities that
              are still being decided are left off this page.
            </p>
          </div>
          <ProductSketch showLink={false} />
        </div>
      </Section>
    </>
  );
}
