import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { site } from "../config/site.ts";
import { features } from "../content/product.ts";
import { HomePage } from "./HomePage.tsx";

const banned = [/pricing/i, /payment processing/i, /online booking/i, /\$\d/];

describe("HomePage", () => {
  it("positions the product without unfinished commercial claims", () => {
    const { container } = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: site.positioning })).toBeInTheDocument();
    expect(screen.getByText(site.summary)).toBeInTheDocument();
    expect(container.textContent).toMatch(/text messaging is not currently operational/i);

    for (const feature of features) {
      expect(screen.getByRole("heading", { level: 3, name: feature.title })).toBeInTheDocument();
    }

    const text = container.textContent ?? "";
    for (const pattern of banned) {
      expect(text).not.toMatch(pattern);
    }
    expect(document.querySelector("form")).toBeNull();
    expect(screen.queryByRole("heading", { name: "How it works" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Questions" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Support" })).not.toBeInTheDocument();
    expect(container.querySelector("#how-it-works, #questions, #support")).toBeNull();
  });
});
