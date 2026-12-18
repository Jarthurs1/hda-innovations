import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
};

export function ButtonLink({ to, children, variant = "solid" }: ButtonLinkProps) {
  const styles = variant === "solid" ? "btn-primary" : "btn-secondary";

  return (
    <Link to={to} className={`btn ${styles}`}>
      {children}
    </Link>
  );
}
