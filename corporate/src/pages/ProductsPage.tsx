import { ArrowRight, Bell, Calendar, CalendarCheck, Users, type LucideIcon } from "lucide-react";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { ProductScreenshot } from "../components/ProductScreenshot.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

const features: readonly { icon: LucideIcon; label: string }[] = [
  { icon: Calendar, label: "Simple appointment scheduling" },
  { icon: CalendarCheck, label: "Daily schedule and availability management" },
  { icon: Users, label: "Client information at your fingertips" },
  { icon: Bell, label: "Appointment reminders, confirmations and rescheduling" },
];

export function ProductsPage() {
  return (
    <>
      <Seo
        title={pages.products.title}
        description={pages.products.description}
        path={pages.products.path}
      />
      <PageHeader title="Products" />
      <Section tone="canvas" containerClassName="py-8 md:py-10">
        <article className="grid items-center gap-8 lg:grid-cols-[11fr_9fr] lg:gap-10">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-brand uppercase">Our product</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-navy-900 md:text-5xl">
              {site.product.name}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-navy-800">
              Scheduling and appointment management designed for independent stylists.
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted">
              Bring your appointments, client information and appointment reminders together in a
              simple, mobile-friendly experience.
            </p>
            <ul className="mt-6 space-y-3.5">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label} className="flex items-start gap-3 text-sm leading-6 text-ink">
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    {feature.label}
                  </li>
                );
              })}
            </ul>
            <a
              href={site.product.previewPath}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-navy-900 px-6 py-2.5 text-sm text-white transition-colors duration-200 hover:bg-navy-800"
            >
              Explore Simple Salon
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <ProductScreenshot />
        </article>
      </Section>
    </>
  );
}
