/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { canonicalUrl, site } from "../config/site.ts";
import { primaryNav, sitemapPages } from "./pages.ts";
import { smsDisclosures } from "./sms.ts";

describe("public routes", () => {
  it("keeps overview and SMS as the only primary navigation", () => {
    expect(primaryNav.map((item) => item.label)).toEqual(["Overview", "SMS Policy"]);
    expect(primaryNav.map((item) => item.to)).toEqual(["/", "/sms"]);
    expect(primaryNav.some((item) => item.to.includes("#"))).toBe(false);
  });

  it("includes the SMS registration pages", () => {
    expect(sitemapPages.map((page) => page.path)).toEqual([
      "/",
      "/sms",
      "/sms-consent",
      "/sms-privacy",
      "/sms-terms",
      "/privacy",
      "/terms",
    ]);
  });

  it("matches the sitemap", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");

    for (const page of sitemapPages) {
      expect(sitemap).toContain(`<loc>${canonicalUrl(page.path)}</loc>`);
    }

    expect(canonicalUrl("/sms")).toBe("https://hdainnovations.com/simplesalon/sms");
    expect(robots).toContain(`Sitemap: ${site.origin}/sitemap.xml`);
    expect(sitemap).not.toContain("simplesalon.hdainnovations.com");
    expect(sitemap).not.toContain("amplifyapp.com");
    expect(sitemap).not.toContain("#");
  });
});

describe("sms disclosures", () => {
  it("keeps the required program language", () => {
    expect(smsDisclosures.frequency).toBe("Message frequency varies.");
    expect(smsDisclosures.rates).toBe("Message and data rates may apply.");
    expect(smsDisclosures.stop).toBe("Reply STOP to opt out.");
    expect(smsDisclosures.help).toBe("Reply HELP for assistance.");
    expect(smsDisclosures.purchase).toBe("Consent is not a condition of purchase.");
    expect(smsDisclosures.sharing).toBe(
      "Mobile telephone numbers, SMS opt-in information, and consent records will not be sold, rented, or shared with third parties or affiliates for their marketing or promotional purposes.",
    );
  });
});
