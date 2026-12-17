import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AboutPage } from "./AboutPage.tsx";

describe("AboutPage", () => {
  it("describes the business and a short company card", () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
    expect(
      screen.getByText(/independent technology consulting and software development business/i),
    ).toBeInTheDocument();
    expect(screen.getByText("Atlanta, Georgia")).toBeInTheDocument();
    expect(screen.getByText("Software Development")).toBeInTheDocument();
    expect(screen.getByText("AI & Automation")).toBeInTheDocument();
    expect(screen.queryByText(/company formation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/legal name/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/simple salon/i)).not.toBeInTheDocument();
  });
});
