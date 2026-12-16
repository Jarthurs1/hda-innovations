import { sampleStylist } from "../config/site.ts";
import { sampleMessages } from "../content/sms.ts";

export function MessageSamples() {
  return (
    <div>
      <p className="text-sm leading-6 text-muted">{sampleStylist.disclaimer}</p>
      <ul className="mt-6 space-y-4">
        {sampleMessages.map((message) => (
          <li key={message.kind} className="border border-line bg-foam p-5">
            <p className="text-xs tracking-[0.14em] text-sage uppercase">{message.kind}</p>
            <p className="mt-3 text-sm leading-6 text-ink">{message.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
