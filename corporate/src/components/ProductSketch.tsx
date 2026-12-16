import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { ButtonLink } from "./ButtonLink.tsx";

const rows = ["9:30  Sample appointment", "11:00  Sample appointment", "2:00  Sample appointment"];

type ProductSketchProps = {
  showLink?: boolean;
};

export function ProductSketch({ showLink = true }: ProductSketchProps) {
  return (
    <div className="border border-line bg-paper p-6">
      <p className="text-xs tracking-[0.16em] text-brand uppercase">{site.product.name}</p>
      <p className="mt-4 font-serif text-2xl text-navy-900">Tuesday</p>
      <ul className="mt-5 space-y-3">
        {rows.map((row) => (
          <li key={row} className="border-t border-line pt-3 font-mono text-xs text-muted">
            {row}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs leading-5 text-muted">
        Illustrative schedule. {site.product.name} is {site.product.status.toLowerCase()}.
      </p>
      {showLink ? (
        <div className="mt-6">
          <ButtonLink to={pages.products.path} variant="ghost">
            View the product
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}
