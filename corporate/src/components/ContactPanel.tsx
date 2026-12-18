import { site } from "../config/site.ts";
import { ContactForm } from "./ContactForm.tsx";

export function ContactPanel() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
      <div>
        <h2 className="font-serif text-[1.65rem] tracking-tight text-navy-900 md:text-[1.98rem]">Let's talk.</h2>
        <p className="mt-4 max-w-sm text-base leading-7 text-muted">
          Tell us what you're trying to simplify, build or improve.
        </p>
        <p className="mt-3 max-w-sm text-base leading-7 text-muted">
          We'd love to hear about your project.
        </p>
        <p className="mt-8 text-xs tracking-[0.16em] text-navy-900 uppercase">Email</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-2 inline-block text-sm text-steel underline decoration-steel/30 underline-offset-4"
        >
          {site.email}
        </a>
      </div>
      <ContactForm />
    </div>
  );
}
