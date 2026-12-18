import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { pages } from "../content/pages.ts";

const interests = [
  "Software Development",
  "Cloud Solutions",
  "AI & Automation",
  "Technology Consulting",
  "Other",
] as const;

type Status = "idle" | "sending" | "sent" | "error";

const controlClass =
  "mt-2 w-full border border-line bg-white px-3 text-sm text-navy-900 outline-none focus:border-navy-900";
const fieldClass = `${controlClass} h-10`;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const endpoint = import.meta.env.VITE_CONTACT_API_URL;

    if (!endpoint) {
      setStatus("error");
      setError("The inquiry form is not available right now.");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json()) as { accepted?: boolean; error?: string };
      if (!response.ok || body.accepted !== true) {
        setStatus("error");
        setError(body.error || "The inquiry could not be sent. Please try again.");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("The inquiry could not be sent. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative border border-line bg-white p-5" noValidate>
      <h2 className="font-serif text-2xl text-navy-900">Send an inquiry</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Company (optional)" name="company" autoComplete="organization" />
        <label className="block text-sm text-navy-900">
          Area of interest
          <select name="interest" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select one
            </option>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm text-navy-900">
        Message
        <textarea name="message" required className={`${controlClass} h-[90px] resize-y`} />
      </label>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center bg-navy-900 px-5 py-2.5 text-sm text-white transition-colors duration-200 hover:bg-navy-800 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Inquiry"}
        </button>
        <Link
          to={pages.privacy.path}
          className="text-sm text-muted underline decoration-navy-900/30 underline-offset-4"
        >
          Privacy policy
        </Link>
      </div>
      <p
        className={`text-sm leading-6 text-muted ${status === "idle" ? "" : "mt-3"}`}
        role="status"
        aria-live="polite"
      >
        {status === "sent" ? "Your inquiry has been sent. We will reply by email." : error}
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
};

function Field({ label, name, type = "text", required = false, autoComplete }: FieldProps) {
  return (
    <label className="block text-sm text-navy-900">
      {label}
      {required ? <span className="sr-only"> required</span> : null}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={fieldClass}
      />
    </label>
  );
}
