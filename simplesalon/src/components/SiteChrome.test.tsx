import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { site } from "../config/site.ts";
import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";

const removed = ["How it works", "Questions"];

describe("Simple Salon navigation", () => {
  it("shows Overview and SMS Policy, with SMS Policy active on the program page", () => {
    render(
      <MemoryRouter initialEntries={["/sms"]}>
        <Header />
      </MemoryRouter>,
    );

    const overview = screen.getByRole("link", { name: "Overview" });
    const sms = screen.getByRole("link", { name: "SMS Policy" });

    expect(overview).toHaveAttribute("href", "/");
    expect(sms).toHaveAttribute("href", "/sms");
    expect(sms.className).toContain("text-sage");
    expect(overview.className).toContain("text-muted");
    expect(overview.className).toContain("hover:text-ink");
    expect(screen.getByRole("link", { name: "Simple Salon, overview" })).toBeInTheDocument();

    for (const label of removed) {
      expect(screen.queryByRole("link", { name: label })).not.toBeInTheDocument();
    }
  });

  it("opens the same two items in the mobile menu", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("link", { name: "Overview" })).toBeVisible();
    expect(screen.getByRole("link", { name: "SMS Policy" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Support" })).not.toBeInTheDocument();
  });

  it("uses a single row of corporate and legal links", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getByText(`© ${new Date().getFullYear()} ${site.legalEntityName}`)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo").firstElementChild).toHaveClass("lg:h-14", "py-3", "lg:py-0");
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      `${site.corporateOrigin}/privacy`,
    );
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      `${site.corporateOrigin}/terms`,
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      `${site.corporateOrigin}/contact`,
    );
    expect(screen.getByRole("link", { name: "← Back to HDA Innovations" })).toHaveAttribute(
      "href",
      `${site.corporateOrigin}/`,
    );

    for (const label of [
      ...removed,
      "Overview",
      "SMS",
      "Support",
      "SMS program",
      "SMS consent",
      "SMS privacy",
      "SMS terms",
    ]) {
      expect(screen.queryByRole("link", { name: label })).not.toBeInTheDocument();
    }
    expect(screen.queryByText(/company formation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(site.supportEmail)).not.toBeInTheDocument();
  });
});
