import { Calendar, Clock, MessageSquare, Users, type LucideIcon } from "lucide-react";
import { benefits, demoApp, screenshots } from "../content/overview.ts";
import { pages } from "../content/pages.ts";
import { AppPhone } from "../components/AppPhone.tsx";
import { Container } from "../components/Container.tsx";
import { CopyCredential } from "../components/CopyCredential.tsx";
import { Seo } from "../components/Seo.tsx";

const sageButton =
  "inline-flex items-center justify-center rounded-md bg-sage px-6 py-3.5 text-sm text-foam transition-colors duration-200 hover:bg-sage-deep";

const benefitIcons: Record<(typeof benefits)[number]["icon"], LucideIcon> = {
  calendar: Calendar,
  message: MessageSquare,
  users: Users,
  clock: Clock,
};

export function HomePage() {
  return (
    <>
      <Seo title={pages.home.title} description={pages.home.description} path={pages.home.path} />
      <Hero />
      <Showcase />
      <Benefits />
      <Demo />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-sand">
      <Container className="py-14 text-center md:py-16">
        <div className="mx-auto max-w-3xl">
        <p className="text-xs tracking-[0.16em] text-sage uppercase">Designed for independent stylists</p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.15] font-medium tracking-tight text-ink md:text-5xl">
          Simple scheduling. Less administration.{" "}
          <span className="mt-1 block">More time with your clients.</span>
        </h1>
        <p className="mt-5 text-base leading-7 text-muted">
          Simple Salon simplifies the everyday responsibilities of independent stylists by bringing
          appointment scheduling, client management and appointment communications together in one
          intuitive mobile application.
        </p>
        <p className="mt-4 text-base leading-7 text-muted">
          Designed to automate appointment reminders and confirmations, Simple Salon helps reduce
          manual follow-ups, minimize administrative work and give stylists more time to focus on
          their clients.
        </p>
        <a href="#demo" className={`${sageButton} mt-8`}>
          Try the Interactive Demo
        </a>
        </div>
      </Container>
    </section>
  );
}

function Showcase() {
  return (
    <section className="border-t border-line bg-sand" aria-label="Application screens">
      <Container className="py-14 md:py-16">
        <div className="grid items-start gap-x-8 gap-y-12 lg:grid-cols-3">
          {screenshots.map((screen) => (
            <article key={screen.id} className={`flex flex-col ${screen.order}`}>
              <div className="flex items-end justify-center lg:h-[35rem]">
                <AppPhone
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  emphasis={screen.emphasis}
                />
              </div>
              <h2 className="mt-6 text-center font-serif text-2xl font-medium text-ink">{screen.title}</h2>
              <p className="mt-3 text-center text-sm leading-6 text-muted">{screen.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Benefits() {
  return (
    <section className="border-t border-line bg-foam">
      <Container className="py-14 md:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-medium text-ink">
            Less administration. More time for what matters.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Simple Salon is designed around the everyday needs of independent stylists, without the
            complexity of traditional salon management software.
          </p>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon];
            return (
              <li key={benefit.title}>
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" className="text-sage" />
                <h3 className="mt-3 font-serif text-2xl font-medium text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{benefit.body}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className="scroll-mt-24 border-t border-line bg-sand">
      <Container className="py-14 text-center md:py-16">
        <div className="mx-auto max-w-2xl">
        <h2 className="font-serif text-4xl font-medium text-ink">Experience Simple Salon</h2>
        <p className="mt-4 text-base leading-7 text-muted">
          See how Simple Salon can simplify your working day. Explore the interactive demo, manage
          sample appointments, create bookings and browse the client directory without creating an
          account.
        </p>
        <a href={demoApp.url} target="_blank" rel="noreferrer" className={`${sageButton} mt-8`}>
          Launch Interactive Demo
        </a>
        <div className="mx-auto mt-8 max-w-md space-y-4 border border-line bg-foam px-5 py-4 text-left">
          <CopyCredential label="Username" value={demoApp.username} />
          <CopyCredential label="Password" value={demoApp.password} />
        </div>
        <p className="mt-5 text-sm leading-6 text-muted">
          The interactive demo contains sample data for demonstration purposes. Please do not enter
          real client information.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Simple Salon is under development. Text messaging is not currently operational.
        </p>
        </div>
      </Container>
    </section>
  );
}
