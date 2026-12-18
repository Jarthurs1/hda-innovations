import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { benefits, demoApp, howItWorksHref, paperToDigitalHref, screenAsset, screenshots } from "../content/overview.ts";
import { HomePage } from "./HomePage.tsx";

const banned = [/pricing/i, /payment processing/i, /online booking/i, /\$\d/];

describe("HomePage", () => {
  it("introduces the product, the real screens, and the demo", () => {
    const { container } = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Simple scheduling. Less administration. More time with your clients.",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Try the Interactive Demo" })).not.toBeInTheDocument();
    expect(screenAsset("book.webp", "/simplesalon/")).toBe("/simplesalon/book.webp");
    expect(screenAsset("calendar.webp", "/")).toBe("/calendar.webp");

    for (const screenShot of screenshots) {
      expect(screen.getByRole("heading", { name: screenShot.title })).toBeInTheDocument();
      expect(screen.getByRole("img", { name: screenShot.alt })).toHaveAttribute("src", screenShot.src);
    }

    for (const benefit of benefits) {
      expect(screen.getByRole("heading", { name: benefit.title })).toBeInTheDocument();
    }
    expect(screen.queryByRole("heading", { name: "More Time for Clients" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Paper to Digital Turn handwritten appointments and customer lists into digital records with AI-assisted photo import." })).toHaveAttribute("href", paperToDigitalHref());
    expect(paperToDigitalHref("/simplesalon/")).toBe("/simplesalon/how-it-works/paper-to-digital");

    const walkthrough = screen.getByRole("link", { name: "Explore Product Tour" });
    expect(walkthrough).toHaveAttribute("href", howItWorksHref());
    expect(walkthrough).not.toHaveAttribute("target");
    expect(howItWorksHref("/")).toBe("/how-it-works");
    expect(howItWorksHref("/simplesalon/")).toBe("/simplesalon/how-it-works");
    expect(screen.queryByText(demoApp.username)).not.toBeInTheDocument();
    expect(screen.queryByText(demoApp.password)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Open application" })).not.toBeInTheDocument();
    expect(
      screen.getByText(
        "Manage appointments, organize clients and automate reminders in one intuitive, mobile-friendly application designed for independent stylists.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Both experiences use sample data. Please do not enter real client information. Simple Salon is currently under development, and live text messaging is not yet available.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Discover how Simple Salon works or explore the application yourself.")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Explore the stylist and customer experiences through an interactive walkthrough of scheduling, paper-to-digital import, reminders, confirmations, and payments.",
      ),
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/automatically reset every 24 hours/i);
    expect(container.textContent).not.toMatch(/text messaging is not currently operational/i);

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

  it("copies a demo credential and shows temporary feedback", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Launch App Demo" }));
    expect(screen.getByRole("link", { name: "Open application" })).toHaveAttribute("href", demoApp.url);
    expect(screen.getByRole("link", { name: "Open application" })).toHaveAttribute("target", "_blank");
    expect(screen.getByText("The application demo uses sample data and resets nightly.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Copy Username" }));

    expect(writeText).toHaveBeenCalledWith(demoApp.username);
    expect(screen.getByRole("button", { name: "Username copied" })).toBeInTheDocument();
  });

  it("still confirms a copy when the clipboard API is blocked", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    const exec = vi.fn().mockReturnValue(true);
    document.execCommand = exec;

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: "Launch App Demo" }));
    await user.click(screen.getByRole("button", { name: "Copy Password" }));

    expect(exec).toHaveBeenCalledWith("copy");
    expect(screen.getByRole("button", { name: "Password copied" })).toBeInTheDocument();
  });
});
