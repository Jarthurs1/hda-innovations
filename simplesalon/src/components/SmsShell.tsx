import type { ReactNode } from "react";
import { Container } from "./Container.tsx";
import { ProgramStatus } from "./ProgramStatus.tsx";
import { Seo } from "./Seo.tsx";
import { SmsNav } from "./SmsNav.tsx";

type SmsShellProps = {
  seoTitle: string;
  heading: string;
  lede: string;
  path: string;
  description: string;
  children: ReactNode;
};

export function SmsShell({ seoTitle, heading, lede, path, description, children }: SmsShellProps) {
  return (
    <>
      <Seo title={seoTitle} description={description} path={path} />
      <header className="border-b border-line bg-foam">
        <Container className="py-11 md:py-[3.2rem]">
          <p className="text-xs tracking-[0.16em] text-sage uppercase">Appointment messaging</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight text-ink md:text-5xl">
            {heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{lede}</p>
        </Container>
      </header>
      <Container className="space-y-8 py-11">
        <SmsNav />
        <ProgramStatus />
        {children}
      </Container>
    </>
  );
}
