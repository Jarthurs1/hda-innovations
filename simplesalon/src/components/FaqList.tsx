import { ChevronDown } from "lucide-react";
import { questions } from "../content/product.ts";

export function FaqList() {
  return (
    <div className="border-y border-line">
      {questions.map((item) => (
        <details key={item.question} className="group border-b border-line last:border-b-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base text-ink">
            {item.question}
            <ChevronDown
              size={18}
              className="shrink-0 text-sage transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-3xl pb-5 text-sm leading-6 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
