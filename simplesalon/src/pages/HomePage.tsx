import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { features, steps } from "../content/product.ts";
import { Container } from "../components/Container.tsx";
import { FaqList } from "../components/FaqList.tsx";
import { FeatureCard } from "../components/FeatureCard.tsx";
import { PhoneMockup } from "../components/PhoneMockup.tsx";
import { Seo } from "../components/Seo.tsx";

const dayRows = [
  ["9:30 AM", "Sample appointment", "Cut"],
  ["11:00 AM", "Sample appointment", "Style"],
  ["2:00 PM", "Sample appointment", "Color"],
];

const clientRows = ["Next visit · Tue 9:30 AM", "Next visit · Tue 11:00 AM", "Next visit · Tue 2:00 PM"];

export function HomePage() {
  return (
    <>
      <Seo title={pages.home.title} description={pages.home.description} path={pages.home.path} />
      <Hero />
      <FeatureSection />
      <MockupSection />
      <HowItWorks />
      <Questions />
      <Support />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-line bg-sand">
      <Container className="grid items-center gap-14 py-16 lg:grid-cols-[minmax(0,1.1fr)_280px] lg:py-24">
        <div className="rise max-w-xl">
          <p className="text-xs tracking-[0.16em] text-sage uppercase">For independent stylists</p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.15] font-medium tracking-tight text-ink sm:text-5xl">
            {site.positioning}
          </h1>
          <p className="mt-6 text-base leading-7 text-muted">{site.summary}</p>
          <p className="mt-4 text-sm leading-6 text-muted">
            The application is under development. This website does not schedule appointments.
            Text messaging is not currently operational.
          </p>
          <p className="mt-6 text-sm text-ink">
            Developed by {site.developerName} · {site.city}, {site.region}
          </p>
        </div>
        <PhoneMockup title="Tuesday">
          <ul className="space-y-3">
            {dayRows.map(([time, label, service]) => (
              <li key={time} className="border-t border-line pt-3">
                <p className="text-xs tracking-wide text-sage">{time}</p>
                <p className="mt-1 text-sm text-ink">{label}</p>
                <p className="text-xs text-muted">{service}</p>
              </li>
            ))}
          </ul>
        </PhoneMockup>
      </Container>
    </section>
  );
}

function FeatureSection() {
  return (
    <section id="scheduling" className="scroll-mt-24 bg-foam">
      <Container className="py-20 md:py-24">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl font-medium text-ink">The working day, in one place</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Simple Salon is being designed around scheduling, the calendar, and the client
            details a stylist needs for those appointments.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function MockupSection() {
  return (
    <section className="bg-sand">
      <Container className="grid items-center gap-12 py-20 md:py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-serif text-4xl font-medium text-ink">Calendar and clients</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            The calendar holds the day. Client details stay with the stylist. The screens here are
            illustrations of that idea, not a released application.
          </p>
          <p className="mt-4 text-sm leading-6 text-muted">
            Appointment texts, when they exist, are described in the{" "}
            <Link to={pages.sms.path} className="text-sage underline decoration-sage/30 underline-offset-4">
              SMS program
            </Link>
            .
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <PhoneMockup title="Calendar">
            <ul className="space-y-3">
              {dayRows.map(([time, label]) => (
                <li key={time} className="flex items-baseline justify-between gap-3 border-t border-line pt-3 text-sm">
                  <span className="text-sage">{time}</span>
                  <span className="text-ink">{label}</span>
                </li>
              ))}
            </ul>
          </PhoneMockup>
          <PhoneMockup title="Clients">
            <ul className="space-y-3">
              {clientRows.map((row) => (
                <li key={row} className="border-t border-line pt-3">
                  <p className="text-sm text-ink">Sample client</p>
                  <p className="text-xs text-muted">{row}</p>
                </li>
              ))}
            </ul>
          </PhoneMockup>
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-foam">
      <Container className="py-20 md:py-24">
        <h2 className="font-serif text-4xl font-medium text-ink">How it works</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number}>
              <p className="font-serif text-3xl text-sage">{step.number}</p>
              <h3 className="mt-3 text-lg text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className="scroll-mt-24 bg-sand">
      <Container className="py-20 md:py-24">
        <h2 className="font-serif text-4xl font-medium text-ink">Questions</h2>
        <div className="mt-8">
          <FaqList />
        </div>
      </Container>
    </section>
  );
}

function Support() {
  return (
    <section id="support" className="scroll-mt-24 bg-foam">
      <Container className="grid gap-10 py-20 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="font-serif text-4xl font-medium text-ink">Support</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Questions about Simple Salon can be directed to {site.developerName}. The address
            below is reserved for that purpose. It is not a working mailbox yet, and this page
            does not send a message.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-xs tracking-[0.14em] text-clay uppercase">Planned email</dt>
              <dd className="mt-1 text-base text-ink">{site.supportEmail}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-clay uppercase">Company</dt>
              <dd className="mt-1 text-base text-ink">
                {site.developerName}, {site.city}, {site.region}
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.14em] text-clay uppercase">Corporate site</dt>
              <dd className="mt-1 text-base text-ink">{site.corporateHost}</dd>
            </div>
          </dl>
        </div>
        <aside className="border border-line bg-sand p-6 md:p-8">
          <h3 className="font-serif text-2xl text-ink">Configuration required</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
            <li className="border-l border-sage pl-4">
              Create {site.supportEmail} before anyone can receive a reply.
            </li>
            <li className="border-l border-sage pl-4">
              Publish {site.host} when this product site is deployed.
            </li>
            <li className="border-l border-sage pl-4">
              The corporate site at {site.corporateHost} is a separate deployment.
            </li>
            <li className="border-l border-sage pl-4">
              An on-site support form needs an email delivery service. This page does not include one.
            </li>
          </ul>
        </aside>
      </Container>
    </section>
  );
}
