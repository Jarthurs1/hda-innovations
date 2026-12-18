/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "./site.ts";

describe("site configuration", () => {
  it("keeps messaging and enrollment flags off", () => {
    expect(site.smsOperational).toBe(false);
    expect(site.carrierApprovalObtained).toBe(false);
    expect(site.participatingSalonsEnrolled).toBe(false);
    expect(site.supportEmail).toBe("john@hdainnovations.com");
    expect(site.supportEmailConfigured).toBe(true);
    expect(site.developerName).toBe("HDA Innovations");
    expect(site.legalEntityName).toBe("HDA Innovations LLC");
    expect(site.legalEntityPending).toBe(false);
    expect(JSON.stringify(site)).not.toMatch(/\b\d{2}-\d{7}\b/);
    expect(site.corporateSiteLive).toBe(false);
  });

  it("does not publish a street address", () => {
    const serialized = JSON.stringify(site);
    expect(serialized).not.toMatch(/\b(street|avenue|boulevard|lane|drive|road|suite|apt)\b/i);
  });
});

describe("homepage metadata", () => {
  it("is present in index.html", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    expect(html).toContain("Simple Salon | Scheduling Software for Independent Hair Stylists");
    expect(html).toContain('rel="canonical" href="https://hdainnovations.com/simplesalon/"');
    expect(html).not.toContain("simplesalon.hdainnovations.com");
  });
});
