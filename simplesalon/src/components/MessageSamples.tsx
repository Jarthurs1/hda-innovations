import { sampleMessages } from "../content/sms.ts";

export function MessageSamples() {
  return (
    <ul className="mt-5 space-y-3">
      {sampleMessages.map((message) => (
        <li key={message.kind} className="border border-line bg-foam px-5 py-4">
          <p className="text-xs tracking-[0.14em] text-sage uppercase">{message.kind}</p>
          <p className="mt-2 text-sm leading-6 text-ink">{message.text}</p>
        </li>
      ))}
    </ul>
  );
}
