import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { sampleMessages, smsDisclosures } from "../content/sms.ts";
import { SmsPage } from "./SmsPage.tsx";
import { SmsPrivacyPage } from "./SmsPrivacyPage.tsx";

describe("SMS program pages", () => {
  it("describes a program that is not operational", () => {
    render(
      <MemoryRouter>
        <SmsPage />
      </MemoryRouter>,
    );

    const text = document.body.textContent ?? "";
    expect(text).toContain("Text messaging is not currently operational.");
    expect(text).toContain("Carrier approval has not been obtained.");
    expect(text).toContain(
      "Simple Salon is a software platform designed to help participating independent stylists manage appointments and send appointment-related communications to consenting clients.",
    );
    expect(text).toContain(smsDisclosures.stop);
    expect(text).toContain(smsDisclosures.help);
    expect(text).toContain(smsDisclosures.purchase);
    expect(text).toContain(smsDisclosures.sharing);
    expect(screen.getByRole("link", { name: "consent demonstration" })).toHaveAttribute(
      "href",
      "/sms-consent",
    );
    expect(screen.getAllByRole("link", { name: "SMS privacy policy" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "SMS terms" }).every((link) => link.getAttribute("href") === "/sms-terms")).toBe(true);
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

    expect(document.body.textContent).toContain(smsDisclosures.sharing);
    expect(screen.getByText(/does not collect mobile numbers/i)).toBeInTheDocument();
  });
});
