import { Link } from "react-router-dom";
import { locationLabel, site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { registrationChecks, smsDisclosures } from "../content/sms.ts";
import { ConfirmList } from "../components/ConfirmList.tsx";
import { DraftNotice } from "../components/DraftNotice.tsx";
import { SmsShell } from "../components/SmsShell.tsx";

export function SmsPrivacyPage() {
  return (
    <SmsShell
      seoTitle={pages.smsPrivacy.title}
      heading="SMS privacy policy"
      lede="Working draft for the planned Simple Salon appointment messaging program. Last updated December 16, 2026."
      path={pages.smsPrivacy.path}
      description={pages.smsPrivacy.description}
    >
      <div className="max-w-3xl space-y-8 text-sm leading-7 text-muted">
        <DraftNotice>
          Review this draft with counsel, and confirm the items at the end, before it is used in a
          carrier registration. Messaging is not operational.
        </DraftNotice>
        <section>
          <h2 className="font-serif text-2xl text-ink">Program</h2>
          <p className="mt-3">{site.summary}</p>
          <p className="mt-3">
            {site.developerName}, based in {locationLabel}, develops Simple Salon.
            {site.legalEntityPending
              ? ` ${site.legalEntityName} is the brand name until company formation is complete.`
              : ` The legal entity is ${site.legalEntityName}.`}
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">What this website collects</h2>
          <p className="mt-3">
            This website does not collect mobile numbers. The consent demonstration has no field for
            a name or a phone number, and it does not transmit a consent record. Hosting logs may
            exist once the site is deployed. Those logs are not an opt-in list.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">What the product is designed to use</h2>
          <p className="mt-3">
            When messaging is implemented, the application is intended to use a mobile number, the
            consent status, the time consent was recorded, the language that was shown, and the
            appointment messages needed to operate the program. That collection is proposed. It is
            not happening on this website.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Sharing</h2>
          <p className="mt-3">{smsDisclosures.sharing}</p>
          <p className="mt-3">
            A company that transmits the messages may process this information only to deliver the
            appointment program. That delivery role is not permission to use the information for the
            company’s own marketing or promotional purposes. The intended messaging service is AWS
            End User Messaging. It is not provisioned here. The processor list should be confirmed
            before registration.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Choice</h2>
          <p className="mt-3">
            {smsDisclosures.purchase} {smsDisclosures.stop} {smsDisclosures.help}{" "}
            {smsDisclosures.frequency} {smsDisclosures.rates} Opt-out handling is not operational yet.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl text-ink">Related pages</h2>
          <p className="mt-3">
            See the <Link className="text-sage underline underline-offset-4" to={pages.privacy.path}>privacy policy</Link>,{" "}
            <Link className="text-sage underline underline-offset-4" to={pages.smsTerms.path}>SMS terms</Link>, and{" "}
            <Link className="text-sage underline underline-offset-4" to={pages.sms.path}>program description</Link>.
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
