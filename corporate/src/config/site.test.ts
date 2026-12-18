/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "./site.ts";

describe("site configuration", () => {
  it("publishes the company name without a street address field", () => {
    expect(site.brandName).toBe("HDA Innovations");
    expect(site.legalEntityName).toBe("HDA Innovations LLC");
    expect(JSON.stringify(site)).not.toMatch(/\b\d{2}-\d{7}\b/);
  });

  it("publishes a city and state without a street address", () => {
    expect(site.city).toBe("Atlanta");
    expect(site.region).toBe("Georgia");
    const serialized = JSON.stringify(site);
    expect(serialized).not.toMatch(/\b(street|avenue|boulevard|lane|drive|road|suite|apt)\b/i);
    expect(serialized).not.toMatch(/\d{1,6}\s+[A-Z][a-z]+/);
  });

  it("publishes the business mailbox and the Simple Salon path", () => {
    expect(site.email).toBe("john@hdainnovations.com");
    expect(site.emailConfigured).toBe(true);
    expect(site.product.previewPath).toBe("/simplesalon/");
    expect(site.product.status).toBe("Under development");
  });
});

describe("public files", () => {
  it("lists the homepage description in index.html", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    expect(html).toContain("HDA Innovations | Software, AI &amp; Cloud Solutions");
    expect(html).toContain(
      "HDA Innovations is an independent Atlanta technology consulting and software development business focused on software, cloud solutions, and AI automation.",
    );
    expect(html).toContain('rel="canonical" href="https://hdainnovations.com/"');
    expect(html).toContain('property="og:image" content="https://hdainnovations.com/og.jpg"');
  });
});
