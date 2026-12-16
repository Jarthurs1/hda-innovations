import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { services } from "../content/services.ts";
import { HomePage } from "./HomePage.tsx";

describe("HomePage", () => {
  it("states the company position and lists four services", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Building software. Simplifying business." }),
    ).toBeInTheDocument();

    for (const service of services) {
      expect(screen.getByRole("heading", { level: 3, name: service.title })).toBeInTheDocument();
    }

    expect(services).toHaveLength(4);
    expect(screen.getByRole("link", { name: "View products" })).toHaveAttribute("href", "/products");
    expect(screen.queryByRole("heading", { name: "Products" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "About" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Send Inquiry" })).not.toBeInTheDocument();
  });
});
