import type { ReactNode } from "react";
import { Container } from "./Container.tsx";

type PageHeaderProps = {
  title: string;
  lede?: ReactNode;
};

export function PageHeader({ title, lede }: PageHeaderProps) {
  return (
    <header className="border-b border-line bg-white">
      <Container className="py-10 md:py-12">
        <h1 className="font-serif text-4xl tracking-tight text-navy-900">{title}</h1>
        {lede ? <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{lede}</p> : null}
      </Container>
    </header>
  );
}
