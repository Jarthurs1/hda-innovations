import type { ReactNode } from "react";
import { Container } from "./Container.tsx";

type SectionProps = {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "white" | "navy" | "canvas";
  containerClassName?: string;
};

const tones = {
  paper: "bg-paper",
  white: "bg-white",
  navy: "bg-navy-900",
  canvas: "bg-[linear-gradient(180deg,#e7eef3_0%,#e4ebf1_100%)]",
};

export function Section({
  id,
  children,
  tone = "paper",
  containerClassName = "py-12 md:py-16",
}: SectionProps) {
  return (
    <section id={id} className={`${tones[tone]} flex-1`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
