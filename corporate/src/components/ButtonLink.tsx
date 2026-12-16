import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
};

export function ButtonLink({ to, children, variant = "solid" }: ButtonLinkProps) {
  const styles =
    variant === "solid"
      ? "bg-navy-900 text-white hover:bg-navy-800"
      : "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white";

  return (
    <Link
      to={to}
      className={`inline-flex items-center px-5 py-2.5 text-sm transition-colors duration-200 ${styles}`}
    >
      {children}
    </Link>
  );
}
