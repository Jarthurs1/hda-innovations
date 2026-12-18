import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { sampleMessages, smsDisclosures } from "../content/sms.ts";
import { SmsPage } from "./SmsPage.tsx";
import { SmsPrivacyPage } from "./SmsPrivacyPage.tsx";
import { SmsTermsPage } from "./SmsTermsPage.tsx";

describe("SMS program pages", () => {
  it("describes appointment messaging that is not yet available", () => {
    render(
      <MemoryRouter>
        <SmsPage />
      </MemoryRouter>,
    );

    const text = document.body.textContent ?? "";
    expect(screen.getByRole("heading", { name: "Appointment Messaging" })).toBeInTheDocument();
    expect(text).toContain(
      "Simple Salon is designed to help independent stylists manage appointments and communicate with their clients through appointment reminders, confirmations and scheduling updates.",
    );
    expect(text).toContain("SMS functionality is currently under development and is not yet available.");
    expect(text).toContain("These messages are illustrative examples.");
    expect(text).not.toContain("Carrier approval has not been obtained.");
    expect(text).not.toContain("Confirm before registration");
    expect(text).not.toContain("What is proposed, and what exists");
    expect(text).not.toMatch(/AWS/i);
    expect(text).toContain(smsDisclosures.stop);
    expect(text).toContain(smsDisclosures.help);
    expect(text).toContain(smsDisclosures.purchase);
    expect(screen.getByRole("link", { name: "consent demonstration" })).toHaveAttribute(
      "href",
      "/sms-consent",
    );
    expect(
      screen.getAllByRole("link", { name: "SMS Privacy Policy" }).every((link) => link.getAttribute("href") === "/sms-privacy"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: "SMS Terms & Conditions" })
        .every((link) => link.getAttribute("href") === "/sms-terms"),
    ).toBe(true);
    expect(screen.getByRole("navigation", { name: "SMS program" })).toHaveTextContent("SMS Program");
    expect(screen.queryByRole("link", { name: "Privacy" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Terms" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "john@hdainnovations.com" })).toHaveAttribute(
      "href",
      "mailto:john@hdainnovations.com",
    );

    for (const message of sampleMessages) {
      expect(text).toContain(message.text);
    }
  });

  it("states the mobile opt-in sharing limit in the SMS privacy policy", () => {
    render(
      <MemoryRouter>
        <SmsPrivacyPage />
      </MemoryRouter>,
    );

    const text = document.body.textContent ?? "";
    expect(text).toContain(smsDisclosures.sharing);
    expect(text).toContain("The messaging program is operated by HDA Innovations LLC.");
    expect(text).toContain("This website does not collect mobile numbers.");
    expect(text).toContain("Mobile telephone numbers, SMS opt-in information, and consent records");
    expect(text).not.toContain("fixed retention period");
    expect(text).toContain("SMS functionality is currently under development and is not yet available.");
    expect(text).not.toContain("Confirm before registration");
    expect(text).not.toMatch(/counsel/i);
  });

  it("publishes the SMS terms without a registration checklist", () => {
    render(
      <MemoryRouter>
        <SmsTermsPage />
      </MemoryRouter>,
    );

    const text = document.body.textContent ?? "";
    expect(text).toContain("operated by HDA Innovations LLC");
    expect(text).toContain("Last updated December 18, 2026.");
    expect(text).toContain(smsDisclosures.frequency);
    expect(text).toContain(smsDisclosures.rates);
    expect(text).toContain(smsDisclosures.stop);
    expect(text).toContain(smsDisclosures.help);
    expect(text).toContain(smsDisclosures.purchase);
    expect(text).toContain("the carrier sends the opt-out confirmation");
    expect(text).not.toContain("fixed retention period");
    expect(
      screen.getAllByRole("link", { name: "SMS Privacy Policy" }).every((link) => link.getAttribute("href") === "/sms-privacy"),
    ).toBe(true);
    expect(text).not.toContain("Confirm before registration");
  });
});
