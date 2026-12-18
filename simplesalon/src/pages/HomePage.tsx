import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Calendar, Compass, MessageSquare, ScanLine, Smartphone, Users, type LucideIcon } from "lucide-react";
import { benefits, demoApp, howItWorksHref, screenshots } from "../content/overview.ts";
import { pages } from "../content/pages.ts";
import { AppPhone } from "../components/AppPhone.tsx";
import { Container } from "../components/Container.tsx";
import { CopyCredential } from "../components/CopyCredential.tsx";
import { Seo } from "../components/Seo.tsx";

const sageButton =
  "inline-flex h-12 w-full items-center justify-center rounded-lg bg-sage px-6 text-sm text-foam transition-colors duration-200 hover:bg-sage-deep";

const outlineButton =
  "inline-flex h-12 w-full items-center justify-center rounded-lg border border-sage bg-transparent px-6 text-sm text-sage transition-colors duration-200 hover:bg-sage hover:text-foam";

const benefitIcons: Record<(typeof benefits)[number]["icon"], LucideIcon> = {
  calendar: Calendar,
  message: MessageSquare,
  users: Users,
  scan: ScanLine,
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
            const content = (
              <>
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" className="text-sage" />
                <h3 className="font-serif text-2xl leading-tight font-medium text-ink lg:whitespace-nowrap">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-6 text-muted">{benefit.body}</p>
              </>
            );
            return (
              <li key={benefit.title} className="mb-4">
                {"href" in benefit ? (
                  <a href={benefit.href} className="grid gap-y-3 text-inherit no-underline">
                    {content}
                  </a>
                ) : (
                  <div className="grid gap-y-3">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

function Demo() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section id="demo" className="scroll-mt-24 border-t border-line bg-sand">
      <Container className="pt-9 pb-6 md:pt-11 md:pb-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-medium text-ink">Experience Simple Salon</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-muted">
            Discover how Simple Salon works or explore the application yourself.
          </p>
          <div className="mt-8 grid items-stretch gap-4 text-left md:grid-cols-2">
            <ExperienceCard
              icon={Compass}
              title="Interactive Product Tour"
              body="Explore the stylist and customer experiences through an interactive walkthrough of scheduling, paper-to-digital import, reminders, confirmations, and payments."
              highlights={["No login required", "Guided, interactive examples"]}
              action={
                <a href={howItWorksHref()} className={sageButton}>
                  Explore Product Tour
                </a>
              }
            />
            <ExperienceCard
              icon={Smartphone}
              title="Live App Demo"
              body="Get hands-on with the actual stylist application. Create appointments, manage your calendar, and explore the client directory using sample data."
              highlights={["Actual application experience", "Demo credentials provided"]}
              action={
                <button type="button" className={outlineButton} onClick={() => setDemoOpen(true)}>
                  Launch App Demo
                </button>
              }
            />
          </div>
          <p className="mx-auto mt-5 max-w-[650px] text-center text-[13px] leading-5 text-muted">
            Both experiences use sample data. Please do not enter real client information. Simple
            Salon is currently under development, and live text messaging is not yet available.
          </p>
        </div>
        <DemoAccess open={demoOpen} onClose={() => setDemoOpen(false)} />
      </Container>
    </section>
  );
}

function ExperienceCard({
  icon: Icon,
  title,
  body,
  highlights,
  action,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  highlights: string[];
  action: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-foam px-6 py-6">
      <Icon size={22} strokeWidth={1.75} aria-hidden="true" className="text-sage" />
      <h3 className="mt-4 font-serif text-2xl font-medium text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-ink">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="mt-auto pt-6">{action}</div>
    </article>
  );
}

function DemoAccess({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md rounded-lg border border-line bg-foam px-6 py-6 text-left"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id={titleId} className="font-serif text-2xl font-medium text-ink">Live App Demo</h3>
        <div className="mt-5 space-y-4">
          <CopyCredential label="Username" value={demoApp.username} />
          <CopyCredential label="Password" value={demoApp.password} />
        </div>
        <a href={demoApp.url} target="_blank" rel="noreferrer" className={`${sageButton} mt-5`}>
          Open application
        </a>
        <p className="mt-4 text-[13px] leading-5 text-muted">
          The application demo uses sample data and resets nightly.
        </p>
        <button ref={closeRef} type="button" className={`${outlineButton} mt-4`} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
