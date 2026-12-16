import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { sampleStylist } from "../config/site.ts";
import { smsDisclosures } from "../content/sms.ts";
import { SmsConsentPage } from "./SmsConsentPage.tsx";

describe("SmsConsentPage", () => {
  it("shows an optional unchecked checkbox and does not transmit anything", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response());

    render(
      <MemoryRouter>
        <SmsConsentPage />
      </MemoryRouter>,
    );

    const checkbox = screen.getByRole("checkbox", { name: /appointment-related text messages/i });
    expect(checkbox).not.toBeChecked();
    expect(checkbox).not.toBeRequired();
    expect(screen.getByText(/demonstration only/i)).toBeInTheDocument();
    expect(screen.getByText(sampleStylist.disclaimer)).toBeInTheDocument();
    expect(document.querySelector("input[type='tel']")).toBeNull();
    expect(document.querySelector("input[type='email']")).toBeNull();
    expect(document.querySelector("textarea")).toBeNull();

    const text = document.body.textContent ?? "";
    expect(text).toContain(smsDisclosures.frequency);
    expect(text).toContain(smsDisclosures.rates);
    expect(text).toContain(smsDisclosures.stop);
    expect(text).toContain(smsDisclosures.help);
    expect(text).toContain(smsDisclosures.purchase);
    expect(screen.getByRole("link", { name: "SMS Privacy Policy" })).toHaveAttribute(
      "href",
      "/sms-privacy",
    );
    expect(screen.getByRole("link", { name: "SMS Terms" })).toHaveAttribute("href", "/sms-terms");

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(screen.getByRole("button", { name: "Review this demonstration" }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/does not collect or transmit/i);
    fetchSpy.mockRestore();
  });
});
