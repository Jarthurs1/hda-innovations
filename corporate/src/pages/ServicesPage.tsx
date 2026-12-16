import { pages } from "../content/pages.ts";
import { services } from "../content/services.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function ServicesPage() {
  return (
    <>
      <Seo
        title={pages.services.title}
        description={pages.services.description}
        path={pages.services.path}
      />
      <PageHeader
        eyebrow="Services"
        title="Software, cloud, and a clearer technical plan."
        lede="Each engagement starts from the operational problem. The four practices below are how that work is usually organized."
      />
      <Section tone="paper">
        <div className="space-y-16">
          {services.map((service) => (
            <ServiceDetail key={service.id} service={service} />
          ))}
        </div>
      </Section>
    </>
  );
}

function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;

  return (
    <article id={service.id} className="scroll-mt-28 grid gap-8 border-t border-line pt-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <div className="mb-5 flex h-10 w-10 items-center justify-center bg-brand-soft text-brand">
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl text-navy-900">{service.title}</h2>
      </div>
      <div>
        <p className="text-base leading-7 text-muted">{service.detail}</p>
        <h3 className="mt-6 text-sm font-medium tracking-[0.12em] text-navy-900 uppercase">
          This work can include
        </h3>
        <ul className="mt-4 space-y-3">
          {service.includes.map((item) => (
            <li key={item} className="border-l border-brand pl-4 text-sm leading-6 text-ink">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
