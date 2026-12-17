import type { ReactNode } from "react";
import { Container } from "./Container.tsx";

type SectionProps = {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "white" | "navy";
};

const tones = {
  paper: "bg-paper",
  white: "bg-white",
  navy: "bg-navy-900",
};

export function Section({ id, children, tone = "paper" }: SectionProps) {
  return (
    <section id={id} className={`${tones[tone]} flex-1`}>
      <Container className="py-12 md:py-16">{children}</Container>
    </section>
  );
}
