import { site } from "../config/site.ts";
import { approachSteps } from "../content/approach.ts";
import { pages } from "../content/pages.ts";
import { services } from "../content/services.ts";
import { ButtonLink } from "../components/ButtonLink.tsx";
import { ContactPanel } from "../components/ContactPanel.tsx";
import { HeroVisual } from "../components/HeroVisual.tsx";
import { ProductSketch } from "../components/ProductSketch.tsx";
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
      <ProductPreview />
      <AboutPreview />
      <Section id="contact" tone="white">
        <ContactPanel />
      </Section>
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
              See the product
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

function ProductPreview() {
  return (
    <Section id="products" tone="paper">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            title="Products"
            lede={`${site.product.name} is our first product. It is a scheduling and appointment application for independent hair stylists, and it is ${site.product.status.toLowerCase()}.`}
          />
          <p className="mt-6 max-w-xl text-sm leading-6 text-muted">
            The product website is published with this site. Its planned address is{" "}
            {site.product.host}. That hostname stays unlinked until the domain is published.
          </p>
          <a
            href={site.product.previewPath}
            className="mt-6 inline-flex items-center bg-navy-900 px-5 py-2.5 text-sm text-white transition-colors duration-200 hover:bg-navy-800"
          >
            Open the Simple Salon website
          </a>
        </div>
        <ProductSketch />
      </div>
    </Section>
  );
}

function AboutPreview() {
  return (
    <Section id="about" tone="white">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading
            title="About"
            lede="HDA Innovations is an independent software development and technology consulting company based in Atlanta, Georgia."
          />
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
            The company is being established to build software products and to help businesses
            apply cloud technology and automation to ordinary operational problems. This site does
            not list clients, certifications, or completed engagements.
          </p>
          <div className="mt-8">
            <ButtonLink to={pages.about.path} variant="ghost">
              More about the company
            </ButtonLink>
          </div>
        </div>
        <dl className="grid content-start gap-6 border border-line bg-paper p-8 text-sm">
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Based in</dt>
            <dd className="mt-2 text-navy-900">Atlanta, Georgia</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Focus</dt>
            <dd className="mt-2 text-navy-900">Software, cloud technology, and automation</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">First product</dt>
            <dd className="mt-2 text-navy-900">{site.product.name}, under development</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
