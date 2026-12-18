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
      <PageHeader title="Services" />
      <Section tone="paper" containerClassName="pt-8 pb-12 md:pb-16">
        {services.map((service, index) => (
          <ServiceDetail key={service.id} service={service} priority={index === 0} />
        ))}
      </Section>
    </>
  );
}

function ServiceDetail({
  service,
  priority,
}: {
  service: (typeof services)[number];
  priority: boolean;
}) {
  return (
    <article
      id={service.id}
      className="scroll-mt-28 grid items-start gap-8 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col gap-3">
        <img
          src={service.image.src}
          alt={service.image.alt}
          width={service.image.width}
          height={service.image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="aspect-video w-[140px] rounded-[6px]"
        />
        <h2 className="font-serif text-2xl leading-[1.2] text-navy-900">{service.title}</h2>
      </div>
      <div>
        <p className="text-base leading-7 text-muted">{service.detail}</p>
        <h3 className="mt-4 text-sm font-medium tracking-[0.12em] text-navy-900 uppercase">
          This work can include
        </h3>
        <ul className="mt-4 space-y-2">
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
