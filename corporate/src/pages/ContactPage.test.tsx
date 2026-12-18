import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactPage } from "./ContactPage.tsx";

describe("ContactPage", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_CONTACT_API_URL", "https://example.test/inquiries");
  });

  it("shows the inquiry introduction and a labeled form", () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Let's talk." })).toBeInTheDocument();
    expect(screen.getByText(/tell us what you're trying to simplify, build or improve/i)).toBeInTheDocument();
    expect(screen.getByText(/we'd love to hear about your project/i)).toBeInTheDocument();
    expect(screen.queryByText("Location")).not.toBeInTheDocument();
    expect(screen.queryByText("Areas of expertise")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "john@hdainnovations.com" })).toHaveAttribute(
      "href",
      "mailto:john@hdainnovations.com",
    );
    expect(screen.getByLabelText(/name/i)).toBeRequired();
    expect(screen.getByLabelText(/email/i)).toBeRequired();
    expect(screen.getByLabelText(/company/i)).not.toBeRequired();
    expect(screen.getByLabelText(/area of interest/i)).toBeRequired();
    expect(screen.getByLabelText(/message/i)).toBeRequired();
    const form = screen.getByRole("button", { name: "Send Inquiry" }).closest("form");
    expect(form).toHaveClass("rounded-[5px]", "border", "border-line", "bg-warm", "p-5");
    expect(screen.getByLabelText(/name/i)).toHaveClass("bg-white");
    expect(screen.getByLabelText(/message/i)).toHaveClass("bg-white");
    expect(screen.getByLabelText(/message/i)).toHaveClass("h-[90px]", "resize-y");
    expect(screen.getByLabelText(/area of interest/i)).toHaveClass("h-10");
    const actions = screen.getByRole("button", { name: "Send Inquiry" }).parentElement;
    expect(actions).toHaveClass("justify-between");
    expect(actions).toContainElement(screen.getByRole("link", { name: "Privacy policy" }));
    expect(form?.querySelector("div")?.className).toContain("md:grid-cols-2");
    expect(form).not.toHaveClass("bg-paper");
    expect(form?.closest("section")).toHaveClass("bg-paper", "flex-1");
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
    expect(screen.queryByText(/configuration required/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/hello@hdainnovations.com/i)).not.toBeInTheDocument();
  });

  it("shows success only after the backend accepts the inquiry", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ accepted: true }),
      }),
    );

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/^email/i), "ada@example.com");
    await user.selectOptions(screen.getByLabelText(/area of interest/i), "Cloud Solutions");
    await user.type(screen.getByLabelText(/message/i), "We need a calmer workflow.");
    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));

    expect(await screen.findByText(/your inquiry has been sent/i)).toBeInTheDocument();
  });

  it("shows an error when the backend does not accept the inquiry", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ accepted: false, error: "Enter a valid email address." }),
      }),
    );

    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/^email/i), "ada@example.com");
    await user.selectOptions(screen.getByLabelText(/area of interest/i), "Other");
    await user.type(screen.getByLabelText(/message/i), "We need a calmer workflow.");
    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));

    expect(await screen.findByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.queryByText(/your inquiry has been sent/i)).not.toBeInTheDocument();
  });
});
