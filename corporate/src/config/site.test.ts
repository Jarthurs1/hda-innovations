/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "./site.ts";

describe("site configuration", () => {
  it("keeps the legal entity configurable and unpublished as a formed company", () => {
    expect(site.brandName).toBe("HDA Innovations");
    expect(site.legalEntityName).toBe("HDA Innovations");
    expect(site.legalEntityPending).toBe(true);
  });

  it("publishes a city and state without a street address", () => {
    expect(site.city).toBe("Atlanta");
    expect(site.region).toBe("Georgia");
    const serialized = JSON.stringify(site);
    expect(serialized).not.toMatch(/\b(street|avenue|boulevard|lane|drive|road|suite|apt)\b/i);
    expect(serialized).not.toMatch(/\d{1,6}\s+[A-Z][a-z]+/);
  });

  it("publishes the business mailbox and keeps the product hostname unpublished", () => {
    expect(site.email).toBe("john@hdainnovations.com");
    expect(site.emailConfigured).toBe(true);
    expect(site.domainLive).toBe(true);
    expect(site.product.siteLive).toBe(false);
    expect(site.product.status).toBe("Under development");
  });
});

describe("public files", () => {
  it("lists the homepage description in index.html", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    expect(html).toContain("HDA Innovations | Building software. Simplifying business.");
    expect(html).toContain('rel="canonical" href="https://hdainnovations.com/"');
  });
});
