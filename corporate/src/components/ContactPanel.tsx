import { ContactForm } from "./ContactForm.tsx";

export function ContactPanel() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <p className="text-base leading-7 text-muted">
        Tell us what you are trying to simplify. A short note is enough: the work, the timing, and
        how you prefer to be reached.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </div>
  );
}
