import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { smsDisclosures } from "../content/sms.ts";
import { SmsShell } from "../components/SmsShell.tsx";

const linkClass = "text-sage underline underline-offset-4";

export function SmsTermsPage() {
  return (
    <SmsShell
      seoTitle={pages.smsTerms.title}
      heading="SMS Terms & Conditions"
      lede="Terms for the Simple Salon appointment messaging program. Last updated December 18, 2026."
      path={pages.smsTerms.path}
      description={pages.smsTerms.description}
    >
      <div className="max-w-3xl space-y-6 text-sm leading-7 text-muted">
        <section>
          <h2 className="font-serif text-2xl text-ink">Program description</h2>
          <p className="mt-3">
            Simple Salon is a product of {site.developerName} and is operated by {site.legalEntityName}.
            It helps independent stylists manage appointments and communicate with their clients.
            The program sends appointment reminders, confirmations, and rescheduling notices to
            clients who agree to receive them.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Appointment-related messaging only</h2>
          <p className="mt-3">
            The program is limited to appointment-related communications. It does not include
            promotional or marketing messages.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Frequency, rates, and choice</h2>
          <ul className="mt-3 space-y-2 text-ink">
            <li>{smsDisclosures.frequency}</li>
            <li>{smsDisclosures.rates}</li>
            <li>{smsDisclosures.stop}</li>
            <li>{smsDisclosures.help}</li>
            <li>{smsDisclosures.purchase}</li>
          </ul>
          <p className="mt-3">
            Consent is optional. A client can receive salon services without agreeing to text
            messages. Reply STOP to opt out. On a toll-free number, the carrier sends the opt-out
            confirmation and blocks further texts from that number. Reply HELP for assistance.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Customer support</h2>
          <p className="mt-3">
            Customer support:{" "}
            <a href={`mailto:${site.supportEmail}`} className={linkClass}>
              {site.supportEmail}
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Privacy</h2>
          <p className="mt-3">
            {smsDisclosures.sharing} The{" "}
            <Link to={pages.smsPrivacy.path} className={linkClass}>
              SMS Privacy Policy
            </Link>{" "}
            explains how mobile telephone numbers, SMS opt-in information, and consent records are
            used.
          </p>
        </section>
      </div>
    </SmsShell>
  );
}
