import type { Service } from "../content/services.ts";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <article className="flex h-full flex-col border border-line bg-white p-8 transition-colors duration-200 hover:border-brand/50">
      <div className="mb-6 flex h-10 w-10 items-center justify-center bg-brand-soft text-brand">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="font-serif text-xl text-navy-900">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
    </article>
  );
}
