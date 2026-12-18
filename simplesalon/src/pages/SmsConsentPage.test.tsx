import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { consentLanguage, smsDisclosures } from "../content/sms.ts";
import { SmsConsentPage } from "./SmsConsentPage.tsx";

describe("SmsConsentPage", () => {
  it("shows a read-only consent demonstration and does not transmit anything", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response());
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");

    render(
      <MemoryRouter>
        <SmsConsentPage />
      </MemoryRouter>,
    );

    const text = document.body.textContent ?? "";
    const checkbox = screen.getByRole("checkbox", { name: consentLanguage });
    expect(checkbox).not.toBeChecked();
    expect(checkbox).not.toBeRequired();
    expect(
      screen.getByText("Demonstration only. No personal information is collected and no text messages are sent."),
    ).toBeInTheDocument();
    expect(screen.getByText("Jordan Lee")).toBeInTheDocument();
    expect(screen.getByText("Northside Studio")).toBeInTheDocument();
    expect(screen.getByText("Powered by Simple Salon, a product of HDA Innovations")).toBeInTheDocument();
    expect(text).toContain("A stylist entering or saving a customer’s mobile telephone number does not create");
    expect(screen.getByText("Taylor Morgan")).toBeInTheDocument();
    expect(screen.getByText("(404) 555-0142")).toBeInTheDocument();
    expect(document.querySelector("input[type='tel']")).toBeNull();
    expect(document.querySelector("input[type='text']")).toBeNull();
    expect(document.querySelector("input[type='email']")).toBeNull();
    expect(document.querySelector("textarea")).toBeNull();

    expect(text).toContain(smsDisclosures.frequency);
    expect(text).toContain(smsDisclosures.rates);
    expect(text).toContain("Reply STOP to opt out or HELP for assistance.");
    expect(text).toContain(smsDisclosures.purchase);
    expect(
      screen.getAllByRole("link", { name: "SMS Privacy Policy" }).every((link) => link.getAttribute("href") === "/sms-privacy"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: "SMS Terms & Conditions" })
        .every((link) => link.getAttribute("href") === "/sms-terms"),
    ).toBe(true);

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/no personal information is collected/i);
    fetchSpy.mockRestore();
    storageSpy.mockRestore();
  });
});
