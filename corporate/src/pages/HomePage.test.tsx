import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { HomePage } from "./HomePage.tsx";

describe("HomePage", () => {
  it("keeps the hero and leaves services on their own page", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Building solutions. Simplifying business." }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Atlanta, Georgia")).not.toBeInTheDocument();
    expect(
      screen.getByText(
        "Intelligent software, cloud technology and AI-powered automation designed to solve everyday business challenges.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View services" })).toHaveAttribute("href", "/services");
    expect(screen.getByRole("link", { name: "View products" })).toHaveAttribute("href", "/products");
    expect(screen.queryByRole("heading", { name: "Services" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Approach" })).not.toBeInTheDocument();
    expect(screen.queryByText("SYSTEM")).not.toBeInTheDocument();
  });
});
