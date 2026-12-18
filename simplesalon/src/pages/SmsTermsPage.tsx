import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { registrationChecks, smsDisclosures } from "../content/sms.ts";
import { ConfirmList } from "../components/ConfirmList.tsx";
import { DraftNotice } from "../components/DraftNotice.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsTermsPage() {
  return (
    <SmsShell
      seoTitle={pages.smsTerms.title}
      heading="SMS terms"
      lede="Working draft terms for appointment-related text messages. Last updated December 16, 2026."
      path={pages.smsTerms.path}
      description={pages.smsTerms.description}
    >
      <div className="max-w-3xl space-y-8 text-sm leading-7 text-muted">
        <DraftNotice>
          These terms describe a program that is not yet operational. Confirm them before a
          registration is submitted. They are not evidence that messages can be sent today.
        </DraftNotice>
        <section>
          <h2 className="font-serif text-2xl text-ink">Program</h2>
          <p className="mt-3">
            {site.summary} Messages are intended to come from the participating stylist or salon,
            identified in the message, using Simple Salon. The intended categories are appointment
            reminders, appointment confirmations, and rescheduling notices.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Not marketing</h2>
          <p className="mt-3">
            This program is intended for appointment-related notices only. Promotional or marketing
            texts are outside this consent. Adding them later would require a separate consent
            design and a new review of the registration.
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
            Agreeing to messages is optional. A client can use a stylist’s services without opting
            in. STOP and HELP are the intended keywords. Neither keyword is being processed today.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Support</h2>
          <p className="mt-3">
            Support:{" "}
            <a href={`mailto:${site.supportEmail}`} className="text-sage underline underline-offset-4">
              {site.supportEmail}
            </a>
            . No support telephone number is published. HELP responses are not operational.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Privacy</h2>
          <p className="mt-3">
            {smsDisclosures.sharing} The{" "}
            <Link to={pages.smsPrivacy.path} className="text-sage underline underline-offset-4">
              SMS privacy policy
            </Link>{" "}
            explains this in more detail.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Confirm before registration</h2>
          <ConfirmList items={registrationChecks} />
        </section>
      </div>
    </SmsShell>
  );
}
