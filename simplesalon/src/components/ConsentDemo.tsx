import type { FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { sampleStylist } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { consentLanguage } from "../content/sms.ts";

const sampleClient = {
  name: "Taylor Morgan",
  mobile: "(404) 555-0142",
} as const;

export function ConsentDemo() {
  const [reviewed, setReviewed] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate autoComplete="off" className="border border-line bg-foam p-6">
      <p className="text-sm leading-6 text-muted">
        Demonstration only. No personal information is collected and no text messages are sent.
      </p>
      <p className="mt-3 text-sm leading-6 text-ink">
        Powered by Simple Salon, a product of HDA Innovations
      </p>
      <h2 className="mt-4 font-serif text-2xl font-medium text-ink">Client consent</h2>
      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample stylist</dt>
          <dd className="mt-1 text-ink">{sampleStylist.stylistName}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample salon</dt>
          <dd className="mt-1 text-ink">{sampleStylist.businessName}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample client</dt>
          <dd className="mt-1 text-ink">{sampleClient.name}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.14em] text-clay uppercase">Sample mobile number</dt>
          <dd className="mt-1 text-ink">{sampleClient.mobile}</dd>
        </div>
      </dl>
      <div className="mt-5 border-t border-line pt-5">
        <label className="flex gap-3 text-sm leading-6 text-ink">
          <input
            name="smsConsent"
            type="checkbox"
            defaultChecked={false}
            className="mt-1 h-4 w-4 shrink-0 accent-sage"
          />
          <span>{consentLanguage}</span>
        </label>
        <p className="mt-3 text-sm leading-6 text-muted">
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
            SMS Terms & Conditions
          </Link>
          .
        </p>
      </div>
      <button
        type="submit"
        className="mt-5 bg-sage-deep px-5 py-2.5 text-sm text-foam transition-colors duration-200 hover:bg-sage"
      >
        Continue
      </button>
      {reviewed ? (
        <p role="status" className="mt-4 text-sm leading-6 text-sage-deep">
          Nothing was saved. No personal information is collected and no text messages are sent.
        </p>
      ) : null}
    </form>
  );
}
