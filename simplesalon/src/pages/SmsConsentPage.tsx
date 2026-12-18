import { pages } from "../content/pages.ts";
import { ConsentDemo } from "../components/ConsentDemo.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsConsentPage() {
  return (
    <SmsShell
      seoTitle={pages.smsConsent.title}
      heading="SMS Consent"
      lede="This page shows the planned client consent step for appointment text messages."
      path={pages.smsConsent.path}
      description={pages.smsConsent.description}
    >
      <div className="max-w-3xl">
        <ConsentDemo />
      </div>
    </SmsShell>
  );
}
