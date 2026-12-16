import { locationLabel, site } from "../config/site.ts";
import { ContactForm } from "./ContactForm.tsx";

const expertise = [
  "Software Development",
  "Cloud Solutions",
  "AI & Automation",
  "Technology Consulting",
];

type ContactPanelProps = {
  showHeading?: boolean;
};

export function ContactPanel({ showHeading = true }: ContactPanelProps) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-2">
      <div>
        {showHeading ? (
          <h2 className="font-serif text-3xl tracking-tight text-navy-900 md:text-4xl">Contact</h2>
        ) : null}
        <p className={`max-w-xl text-base leading-7 text-muted ${showHeading ? "mt-4" : ""}`.trim()}>
          Tell us what you are trying to simplify. A short note is enough: the work, the timing,
          and how you prefer to be reached.
        </p>
        <dl className="mt-8 space-y-5 text-sm">
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Location</dt>
            <dd className="mt-1 text-base text-navy-900">{locationLabel}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Email</dt>
            <dd className="mt-1 text-base text-navy-900">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-navy-900/30 underline-offset-4"
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Areas of expertise</dt>
            <dd className="mt-2">
              <ul className="space-y-2">
                {expertise.map((item) => (
                  <li key={item} className="border-l border-brand pl-4 text-base text-navy-900">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
