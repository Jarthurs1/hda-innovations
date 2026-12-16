import { Container } from "./Container.tsx";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  lede: string;
};

export function PageHeader({ eyebrow, title, lede }: PageHeaderProps) {
  return (
    <header className="border-b border-line bg-white">
      <Container className="py-16 md:py-20">
        <p className="text-xs font-medium tracking-[0.16em] text-brand uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-navy-900 md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{lede}</p>
      </Container>
    </header>
  );
}
