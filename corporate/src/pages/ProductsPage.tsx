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
      <Section tone="paper" containerClassName="flex flex-1 items-center py-3">
        <article className="grid w-full items-center gap-6 lg:grid-cols-[11fr_9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-steel uppercase">
              Currently in development
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-navy-900">
              {site.product.name}
            </h2>
            <p className="mt-2 max-w-xl text-lg leading-6 text-ink">
              Scheduling and appointment management designed for independent stylists.
            </p>
            <p className="mt-1 max-w-xl text-sm leading-6 text-muted">
              Bring your appointments, client information and appointment reminders together in a
              simple, mobile-friendly experience.
            </p>
            <ul className="mt-4 space-y-2.5">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label} className="flex items-center gap-3 text-base leading-6 text-ink">
                    <Icon size={26} strokeWidth={2} aria-hidden="true" className="shrink-0 text-steel" />
                    {feature.label}
                  </li>
                );
              })}
            </ul>
            <a
              href={site.product.previewPath}
              className="btn btn-primary mt-5 h-12 w-[260px]"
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
