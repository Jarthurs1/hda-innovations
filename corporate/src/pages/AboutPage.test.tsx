import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AboutPage } from "./AboutPage.tsx";

describe("AboutPage", () => {
  it("describes the business without a side card", () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Technology with purpose." })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /interlocking navy, slate, and silver/i })).toHaveAttribute(
      "src",
      "/about-sculpture.webp",
    );
    expect(
      screen.getByText(/independent technology consulting and software development business/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/based in Atlanta, Georgia/i)).toBeInTheDocument();
    expect(screen.queryByText("Location")).not.toBeInTheDocument();
    expect(screen.queryByText("Focus")).not.toBeInTheDocument();
    expect(screen.queryByText(/company formation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/legal name/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/simple salon/i)).not.toBeInTheDocument();
  });
});
