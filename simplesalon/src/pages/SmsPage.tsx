import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { smsDisclosures } from "../content/sms.ts";
import { MessageSamples } from "../components/MessageSamples.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

const linkClass = "text-sage underline decoration-sage/30 underline-offset-4";

export function SmsPage() {
  return (
    <SmsShell
      seoTitle={pages.sms.title}
      heading="Appointment Messaging"
      lede="Simple Salon is designed to help independent stylists manage appointments and communicate with their clients through appointment reminders, confirmations and scheduling updates."
      path={pages.sms.path}
      description={pages.sms.description}
    >
      <section className="max-w-3xl space-y-3 text-sm leading-7 text-muted">
        <h2 className="font-serif text-2xl font-medium text-ink">Program purpose</h2>
        <p>
          The planned messaging program is limited to appointment-related communications. It is
          intended to send reminders before a visit, confirmations of a scheduled time, and notices
          when an appointment is rescheduled. It does not include promotional or marketing messages.
        </p>
        <p>
          Messages are intended to identify Simple Salon and the participating salon, so the
          recipient can see who the appointment is with. Salon and stylist names are set in the
          application for each participating business.
        </p>
      </section>
      <section className="max-w-3xl">
        <h2 className="font-serif text-2xl font-medium text-ink">Example messages</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          These messages are illustrative examples. Northside Studio and Jordan are sample names
          used only to show how a message would read.
        </p>
        <MessageSamples />
      </section>
      <section className="max-w-3xl space-y-3 text-sm leading-7 text-muted">
        <h2 className="font-serif text-2xl font-medium text-ink">Consent and opt-out</h2>
        <p>
          Appointment messages are intended only for clients who agree to receive them.{" "}
          {smsDisclosures.purchase} {smsDisclosures.frequency}{" "}
          {smsDisclosures.rates} {smsDisclosures.stop} {smsDisclosures.help}
        </p>
        <p>
          A STOP reply is intended to unsubscribe the client from appointment text messages from
          this messaging program. HELP is intended to return support contact information.
        </p>
        <p>
          The{" "}
          <Link to={pages.smsConsent.path} className={linkClass}>
            consent demonstration
          </Link>{" "}
          shows the planned optional checkbox. It does not create a subscription. See the{" "}
          <Link to={pages.smsPrivacy.path} className={linkClass}>
            SMS Privacy Policy
          </Link>{" "}
          and the{" "}
          <Link to={pages.smsTerms.path} className={linkClass}>
            SMS Terms & Conditions
          </Link>
          .
        </p>
      </section>
      <section className="max-w-3xl space-y-3 text-sm leading-7 text-muted">
        <h2 className="font-serif text-2xl font-medium text-ink">Customer support</h2>
        <p>
          For assistance with appointment messages, contact{" "}
          <a href={`mailto:${site.supportEmail}`} className={linkClass}>
            {site.supportEmail}
          </a>
          .
        </p>
      </section>
    </SmsShell>
  );
}
