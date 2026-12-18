import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { smsDisclosures } from "../content/sms.ts";
import { SmsShell } from "../components/SmsShell.tsx";

const linkClass = "text-sage underline underline-offset-4";

export function SmsPrivacyPage() {
  return (
    <SmsShell
      seoTitle={pages.smsPrivacy.title}
      heading="SMS Privacy Policy"
      lede="How the planned appointment messaging program is intended to use mobile numbers and consent records. Last updated December 18, 2026."
      path={pages.smsPrivacy.path}
      description={pages.smsPrivacy.description}
    >
      <div className="max-w-3xl space-y-6 text-sm leading-7 text-muted">
        <section>
          <h2 className="font-serif text-2xl text-ink">This website</h2>
          <p className="mt-3">
            This website does not collect mobile numbers. The consent demonstration shows sample
            information and does not save or transmit it. Standard hosting logs, if kept by the
            website host, are not an opt-in list.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Information used by the planned program</h2>
          <p className="mt-3">
            When messaging is available, the program is intended to use a client’s mobile telephone
            number, the consent record for that number, and the appointment details needed to send
            reminders, confirmations, and rescheduling notices. The consent record is intended to
            include whether the client agreed, when that agreement was recorded, and the consent
            language that was shown.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">How the information is used</h2>
          <p className="mt-3">
            Mobile numbers and consent records are intended to be used only to send
            appointment-related text messages and to honor opt-out and help requests. They are not
            intended for promotional or marketing messages.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Service providers</h2>
          <p className="mt-3">{smsDisclosures.sharing}</p>
          <p className="mt-3">
            Authorized service providers may process mobile numbers, consent records, and message
            content solely as necessary to operate and deliver the messaging service. That
            processing is not permission for a provider to use the information for its own marketing
            or promotional purposes.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Protection and retention</h2>
          <p className="mt-3">
            Access to mobile numbers and consent records is intended to be limited to operating the
            messaging program. A fixed retention period has not been set, because the program is not
            yet available. Records are intended to be kept only as long as needed to send
            appointment messages and to honor an opt-out.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Opt-out and choices</h2>
          <p className="mt-3">
            {smsDisclosures.purchase} A client may decline appointment texts and still receive salon
            services. {smsDisclosures.stop} {smsDisclosures.help} A STOP reply is intended to stop
            further appointment text messages from this messaging program.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Support</h2>
          <p className="mt-3">
            Questions about this policy can be sent to{" "}
            <a href={`mailto:${site.supportEmail}`} className={linkClass}>
              {site.supportEmail}
            </a>
            . See also the{" "}
            <Link to={pages.smsTerms.path} className={linkClass}>
              SMS Terms & Conditions
            </Link>
            .
          </p>
        </section>
      </div>
    </SmsShell>
  );
}
