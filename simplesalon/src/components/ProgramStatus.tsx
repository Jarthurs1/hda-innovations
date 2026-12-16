import { site } from "../config/site.ts";

export function ProgramStatus() {
  const messaging = site.smsOperational
    ? "Text messaging is currently operational."
    : "Text messaging is not currently operational.";
  const approval = site.carrierApprovalObtained
    ? "Carrier approval has been obtained."
    : "Carrier approval has not been obtained.";
  const enrollment = site.participatingSalonsEnrolled
    ? "Participating salons are enrolled."
    : "No participating salons are enrolled, and this website does not represent a customer list.";

  return (
    <aside className="border border-line bg-sage-soft/60 px-5 py-4 text-sm leading-6 text-ink">
      <p className="font-medium">Program status</p>
      <ul className="mt-2 space-y-1">
        <li>{messaging}</li>
        <li>{approval}</li>
        <li>{enrollment}</li>
      </ul>
    </aside>
  );
}
