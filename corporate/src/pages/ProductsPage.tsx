import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { ProductSketch } from "../components/ProductSketch.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

type Product = {
  name: string;
  status: string;
  description: string;
  points: readonly string[];
  href: string;
  linkLabel: string;
};

const products: readonly Product[] = [
  {
    name: site.product.name,
    status: site.product.status,
    description:
      "Simple Salon is a scheduling and appointment management application designed for independent hair stylists. It brings appointments, client information and appointment reminders together in a simple, mobile-friendly experience.",
    points: [
      "Scheduling and appointment records for an independent stylist",
      "A calendar for the working day",
      "Client details kept with the stylist",
      "Appointment reminders, confirmations, and rescheduling notices",
    ],
    href: site.product.previewPath,
    linkLabel: "Explore Simple Salon",
  },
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
        title="Practical software. Real-world solutions."
        lede="We develop focused software products designed to simplify everyday business operations."
      />
      <Section tone="paper">
        <div className="space-y-20">
          {products.map((product) => (
            <article key={product.name} className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="inline-flex border border-line bg-white px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-navy-800 uppercase">
                  {product.status}
                </p>
                <h2 className="mt-6 font-serif text-3xl text-navy-900">{product.name}</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{product.description}</p>
                <ul className="mt-8 space-y-3">
                  {product.points.map((point) => (
                    <li key={point} className="border-l border-brand pl-4 text-sm leading-6 text-ink">
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={product.href}
                  className="mt-8 inline-flex items-center bg-navy-900 px-5 py-2.5 text-sm text-white transition-colors duration-200 hover:bg-navy-800"
                >
                  {product.linkLabel}
                </a>
              </div>
              {product.name === site.product.name ? <ProductSketch /> : null}
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
