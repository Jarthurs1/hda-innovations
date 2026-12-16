import { site } from "../config/site.ts";
import { approachSteps } from "../content/approach.ts";
import { pages } from "../content/pages.ts";
import { services } from "../content/services.ts";
import { ButtonLink } from "../components/ButtonLink.tsx";
import { HeroVisual } from "../components/HeroVisual.tsx";
import { Section } from "../components/Section.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { Seo } from "../components/Seo.tsx";
import { ServiceCard } from "../components/ServiceCard.tsx";
import { Container } from "../components/Container.tsx";

export function HomePage() {
  return (
    <>
      <Seo title={pages.home.title} description={pages.home.description} path={pages.home.path} />
      <Hero />
      <ServicesPreview />
      <ApproachPreview />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="grid items-center gap-14 py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(260px,420px)] lg:py-28">
        <div className="rise max-w-xl">
          <p className="text-xs font-medium tracking-[0.16em] text-brand uppercase">
            {site.city}, {site.region}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-navy-900 md:text-5xl">
            {site.headline}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">{site.supporting}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={pages.services.path}>View services</ButtonLink>
            <ButtonLink to={pages.products.path} variant="ghost">
              View products
            </ButtonLink>
          </div>
        </div>
        <HeroVisual />
      </Container>
    </section>
  );
}

function ServicesPreview() {
  return (
    <Section id="services" tone="white">
      <SectionHeading
        title="Services"
        lede="Four ways we help a business move from an operational problem to software it can use."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </Section>
  );
}

function ApproachPreview() {
  return (
    <Section id="approach" tone="navy">
      <SectionHeading
        tone="navy"
        title="Approach"
        lede="A short path from understanding the work to leaving behind software people can run."
      />
      <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {approachSteps.map((step) => (
          <li key={step.number}>
            <p className="font-serif text-2xl text-mist">{step.number}</p>
            <h3 className="mt-3 text-lg text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-mist">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
