import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { features } from "../content/product.ts";
import { Container } from "../components/Container.tsx";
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
