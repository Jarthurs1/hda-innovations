import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { registrationChecks, smsDisclosures } from "../content/sms.ts";
import { ConfirmList } from "../components/ConfirmList.tsx";
import { MessageSamples } from "../components/MessageSamples.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsPage() {
  return (
    <SmsShell
      seoTitle={pages.sms.title}
      heading="Appointment reminder program"
      lede={site.summary}
      path={pages.sms.path}
      description={pages.sms.description}
    >
      <section className="max-w-3xl space-y-4 text-sm leading-7 text-muted">
        <h2 className="font-serif text-3xl font-medium text-ink">What the program is for</h2>
        <p>
          The planned program lets a participating independent stylist send appointment-related
          messages to clients who have consented. The intended messages are reminders before a
          visit, confirmations of a scheduled time, and notices when an appointment is rescheduled.
        </p>
        <p>
          Each message is intended to name the participating salon or stylist, so the recipient can
          see who the appointment is with. Simple Salon is the software platform. {site.developerName}{" "}
          develops Simple Salon. {site.developerName} is not presented as the salon.
        </p>
        <p>
          This page describes that design for a future AWS End User Messaging toll-free registration.
          It is not a claim that messages are being sent.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-3xl font-medium text-ink">Illustrative messages</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          These examples are not being sent. Final wording should be confirmed before a registration
          is submitted.
        </p>
        <div className="mt-6">
          <MessageSamples />
        </div>
      </section>
      <section className="max-w-3xl">
        <h2 className="font-serif text-3xl font-medium text-ink">Consent, help, and opt-out</h2>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-ink">
          <li>{smsDisclosures.frequency}</li>
          <li>{smsDisclosures.rates}</li>
          <li>{smsDisclosures.stop}</li>
          <li>{smsDisclosures.help}</li>
          <li>{smsDisclosures.purchase}</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted">
          The{" "}
          <Link to={pages.smsConsent.path} className="text-sage underline decoration-sage/30 underline-offset-4">
            consent demonstration
          </Link>{" "}
          shows the optional checkbox and the language around it. Checking that box on this website
          does not opt anyone in. A production consent record would have to be created inside the
          Simple Salon application, which is still under development.
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">{smsDisclosures.sharing}</p>
        <p className="mt-4 text-sm leading-6 text-muted">
          Read the{" "}
          <Link to={pages.smsPrivacy.path} className="text-sage underline decoration-sage/30 underline-offset-4">
            SMS privacy policy
          </Link>{" "}
          and the{" "}
          <Link to={pages.smsTerms.path} className="text-sage underline decoration-sage/30 underline-offset-4">
            SMS terms
          </Link>
          .
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          Support:{" "}
          <a
            href={`mailto:${site.supportEmail}`}
            className="text-sage underline decoration-sage/30 underline-offset-4"
          >
            {site.supportEmail}
          </a>
          . No support telephone number is published. Automated HELP replies are not operational.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-3xl font-medium text-ink">What is proposed, and what exists</h2>
        <div className="mt-6 overflow-x-auto border border-line">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-foam text-ink">
              <tr>
                <th className="px-4 py-3 font-medium">Area</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-muted">
              <tr className="border-t border-line">
                <td className="px-4 py-3">Scheduling application</td>
                <td className="px-4 py-3">Under development. This website does not provide it.</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">SMS sending</td>
                <td className="px-4 py-3">Not implemented. Not operational.</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">Carrier registration</td>
                <td className="px-4 py-3">Not submitted. Approval has not been obtained.</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">Consent capture</td>
                <td className="px-4 py-3">
                  The production application has no operational consent process connected to this
                  website. The consent page is a demonstration of proposed language.
                </td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">STOP and HELP handling</td>
                <td className="px-4 py-3">Intended keywords. Automated handling is not operational.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="font-serif text-3xl font-medium text-ink">Confirm before registration</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          Do not submit a toll-free registration from these pages until the items below are
          confirmed. Several describe operational requirements this website does not meet.
        </p>
        <ConfirmList items={registrationChecks} />
      </section>
    </SmsShell>
  );
}
