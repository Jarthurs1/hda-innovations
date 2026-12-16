import type { Feature } from "../content/product.ts";

export function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;

  return (
    <article className="flex h-full flex-col border border-line bg-foam p-7 transition-colors duration-200 hover:border-sage/40">
      <div className="mb-5 flex h-10 w-10 items-center justify-center bg-sage-soft text-sage">
        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl font-medium text-ink">{feature.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{feature.body}</p>
    </article>
  );
}
