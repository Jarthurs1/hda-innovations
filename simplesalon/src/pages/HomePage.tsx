import { Calendar, Clock, MessageSquare, Users, type LucideIcon } from "lucide-react";
import { benefits, demoApp, howItWorksHref, screenshots } from "../content/overview.ts";
import { pages } from "../content/pages.ts";
import { AppPhone } from "../components/AppPhone.tsx";
import { Container } from "../components/Container.tsx";
import { CopyCredential } from "../components/CopyCredential.tsx";
import { Seo } from "../components/Seo.tsx";

const sageButton =
  "inline-flex items-center justify-center rounded-md bg-sage px-6 py-3.5 text-sm text-foam transition-colors duration-200 hover:bg-sage-deep";

const outlineButton =
  "inline-flex items-center justify-center rounded-md border border-sage bg-transparent px-6 py-3.5 text-sm text-sage transition-colors duration-200 hover:bg-sage hover:text-foam";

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
      <Container className="pt-8 pb-1 text-center md:pt-9 md:pb-2">
        <div className="mx-auto max-w-3xl">
        <p className="text-xs tracking-[0.16em] text-sage uppercase">Designed for independent stylists</p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.15] font-medium tracking-tight text-ink md:text-5xl">
          Simple scheduling. Less administration.{" "}
          <span className="mt-1 block">More time with your clients.</span>
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Manage appointments, organize clients and automate reminders in one intuitive,
          mobile-friendly application designed for independent stylists.
        </p>
        </div>
      </Container>
    </section>
  );
}

function Showcase() {
  return (
    <section className="bg-sand" aria-label="Application screens">
      <Container className="pt-4 pb-9 md:pt-6 md:pb-10">
        <div className="grid items-start gap-x-8 gap-y-9 lg:grid-cols-3">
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
              <h2 className="mt-5 text-center font-serif text-2xl font-medium text-ink">{screen.title}</h2>
              <p className="mt-2 text-center text-sm leading-6 text-muted">{screen.body}</p>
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
      <Container className="py-11 md:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-medium text-ink">
            Less administration. More time for what matters.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Simple Salon is designed around the everyday needs of independent stylists, without the
            complexity of traditional salon management software.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon];
            return (
              <li key={benefit.title} className="mb-4 grid grid-rows-subgrid row-span-3">
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" className="text-sage" />
                <h3 className="font-serif text-2xl leading-tight font-medium text-ink lg:whitespace-nowrap">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-6 text-muted">{benefit.body}</p>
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
      <Container className="pt-9 pb-6 text-center md:pt-11 md:pb-8">
        <div className="mx-auto max-w-2xl">
        <h2 className="font-serif text-4xl font-medium text-ink">Experience Simple Salon</h2>
        <p className="mt-3 text-base leading-7 text-muted">
          See how Simple Salon can simplify your working day. Explore the interactive demo, manage
          sample appointments, create bookings and browse the client directory without creating an
          account.
        </p>
        <a href={howItWorksHref()} className={`${outlineButton} mx-auto mt-5 w-full max-w-md`}>
          How It Works
        </a>
        <div className="mx-auto mt-3 max-w-md border border-line bg-foam px-5 py-5 text-left">
          <div className="space-y-4">
            <CopyCredential label="Username" value={demoApp.username} />
            <CopyCredential label="Password" value={demoApp.password} />
          </div>
          <a href={demoApp.url} target="_blank" rel="noreferrer" className={`${sageButton} mt-5 w-full`}>
            Launch Interactive Demo
          </a>
        </div>
        <p className="mx-auto mt-4 max-w-[650px] text-center text-[13px] leading-5 text-muted">
          The interactive demo uses sample data and resets nightly. Please do not enter real client
          information. Simple Salon is currently under development, and text messaging is not yet
          operational.
        </p>
        </div>
      </Container>
    </section>
  );
}
