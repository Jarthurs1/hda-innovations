import type { FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { sampleStylist } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { smsDisclosures } from "../content/sms.ts";

export function ConsentDemo() {
  const [reviewed, setReviewed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate autoComplete="off" className="border border-line bg-foam p-6 md:p-8">
      <p className="text-xs font-medium tracking-[0.16em] text-sage uppercase">Demonstration only</p>
      <h2 className="mt-3 font-serif text-3xl font-medium text-ink">Appointment messages</h2>
      <p className="mt-3 text-sm leading-6 text-muted">
        This is a demonstration of proposed consent language. It does not collect or transmit
        personal information, and it does not create a consent record. Do not enter real personal
        information. There is no field on this form that can accept it.
      </p>
      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample stylist</dt>
          <dd className="mt-1 text-ink">{sampleStylist.stylistName}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample business</dt>
          <dd className="mt-1 text-ink">{sampleStylist.businessName}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-5 text-muted">{sampleStylist.disclaimer}</p>
      <div className="mt-6 border-t border-line pt-6">
        <label className="flex gap-3 text-sm leading-6 text-ink">
          <input
            name="smsConsent"
            type="checkbox"
            defaultChecked={false}
            className="mt-1 h-4 w-4 shrink-0 accent-sage"
          />
          <span>
            I agree to receive appointment-related text messages from {sampleStylist.businessName}{" "}
            ({sampleStylist.stylistName}) through Simple Salon, such as reminders, confirmations,
            and rescheduling notices. {smsDisclosures.frequency} {smsDisclosures.rates}{" "}
            {smsDisclosures.stop} {smsDisclosures.help} {smsDisclosures.purchase}{" "}
            <Link
              to={pages.smsPrivacy.path}
              className="text-sage underline decoration-sage/30 underline-offset-4"
            >
              SMS Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              to={pages.smsTerms.path}
              className="text-sage underline decoration-sage/30 underline-offset-4"
            >
              SMS Terms
            </Link>
            .
          </span>
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 bg-sage-deep px-5 py-2.5 text-sm text-foam transition-colors duration-200 hover:bg-sage"
      >
        Review this demonstration
      </button>
      {reviewed ? (
        <p role="status" className="mt-4 text-sm leading-6 text-sage-deep">
          This demonstration does not collect or transmit personal information, and it does not
          create a consent record.
        </p>
      ) : null}
    </form>
  );
}
