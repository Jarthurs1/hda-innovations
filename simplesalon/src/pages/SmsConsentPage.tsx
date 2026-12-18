import { pages } from "../content/pages.ts";
import { ConsentDemo } from "../components/ConsentDemo.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsConsentPage() {
  return (
    <SmsShell
      seoTitle={pages.smsConsent.title}
      heading="SMS Consent"
      lede="The client provides consent by agreeing to appointment text messages. Saving a mobile number is not consent."
      path={pages.smsConsent.path}
      description={pages.smsConsent.description}
    >
      <div className="max-w-3xl space-y-5">
        <p className="text-sm leading-7 text-muted">
          Before an appointment text is sent, the client personally agrees to the disclosure below.
          The agreement is optional, starts unchecked, and is not required to book or receive a
          service. A stylist entering or saving a customer’s mobile telephone number does not create
          that agreement.
        </p>
        <ConsentDemo />
      </div>
    </SmsShell>
  );
}
