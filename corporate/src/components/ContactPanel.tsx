import { locationLabel, site } from "../config/site.ts";
import { EmailAddress } from "./EmailAddress.tsx";

type ContactPanelProps = {
  showHeading?: boolean;
};

export function ContactPanel({ showHeading = true }: ContactPanelProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        {showHeading ? (
          <h2 className="font-serif text-3xl tracking-tight text-navy-900 md:text-4xl">Contact</h2>
        ) : null}
        <p className={`${showHeading ? "mt-4" : ""} max-w-xl text-base leading-7 text-muted`}>
          Tell us what you are trying to simplify. HDA Innovations works with organizations
          that need software, a cloud system, or a clearer technical plan.
        </p>
        <dl className="mt-8 space-y-5 text-sm">
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Location</dt>
            <dd className="mt-1 text-base text-navy-900">{locationLabel}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Email</dt>
            <dd className="mt-1 text-base text-navy-900">
              <EmailAddress address={site.email} configured={site.emailConfigured} />
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">Planned website</dt>
            <dd className="mt-1 text-base text-navy-900">{site.domain}</dd>
          </div>
        </dl>
      </div>
      <aside className="border border-line bg-paper p-6 md:p-8">
        <h3 className="font-serif text-2xl text-navy-900">Configuration required</h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          This website does not include an inquiry form. A form that cannot deliver a message
          would look as if it had. Email below is the intended address, and it is not active yet.
        </p>
        <ul className="mt-5 space-y-3 text-sm leading-6 text-ink">
          <li className="border-l border-brand pl-4">
            Register {site.domain} and point it at this site when you are ready to publish.
          </li>
          <li className="border-l border-brand pl-4">
            Create the mailbox {site.email}. Until that mailbox exists, the address is shown for reference and cannot receive mail.
          </li>
          <li className="border-l border-brand pl-4">
            An on-site form needs a delivery service, such as Amazon SES, before it can be added.
          </li>
        </ul>
        <p className="mt-5 text-sm leading-6 text-muted">
          Nothing on this page is transmitted. The mailbox, and any future form, stay off until
          the items above are in place.
        </p>
      </aside>
    </div>
  );
}
