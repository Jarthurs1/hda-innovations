import { pages } from "../content/pages.ts";
import { ConsentDemo } from "../components/ConsentDemo.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsConsentPage() {
  return (
    <SmsShell
      seoTitle={pages.smsConsent.title}
      heading="Consent demonstration"
      lede="This page shows the optional consent control the product is designed to present. It is not a live opt-in."
      path={pages.smsConsent.path}
      description={pages.smsConsent.description}
    >
      <div className="max-w-3xl">
        <ConsentDemo />
      </div>
    </SmsShell>
  );
}
