import { ArrowRight, Bell, Calendar, CalendarCheck, Users, type LucideIcon } from "lucide-react";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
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
      <Section tone="canvas" containerClassName="py-14">
        <article className="grid items-center gap-6 lg:grid-cols-[11fr_9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#287A80] uppercase">
              Our product
            </p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-navy-900 md:text-5xl">
              {site.product.name}
            </h1>
            <p className="mt-3 max-w-xl text-xl leading-7 text-navy-800">
              Scheduling and appointment management designed for independent stylists.
            </p>
            <p className="mt-2 max-w-xl text-base leading-6 text-muted">
              Bring your appointments, client information and appointment reminders together in a
              simple, mobile-friendly experience.
            </p>
            <ul className="mt-7 space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.label} className="flex items-center gap-3 text-base leading-6 text-ink">
                    <Icon size={26} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[#287A80]" />
                    {feature.label}
                  </li>
                );
              })}
            </ul>
            <a
              href={site.product.previewPath}
              className="mt-9 inline-flex h-14 w-[260px] items-center justify-center gap-2 rounded-lg bg-navy-900 text-sm text-white transition-colors duration-200 hover:bg-navy-800"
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
