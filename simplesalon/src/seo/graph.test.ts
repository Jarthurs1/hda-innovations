import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { pageGraph, staticRoutes, walkthroughRoute, type StaticDocument } from "./graph.ts";

const { annotateWalkthrough, applyDocument } = createRequire(import.meta.url)(
  "../../../scripts/stamp-html.mjs",
) as {
  annotateWalkthrough: (html: string, meta: StaticDocument) => string;
  applyDocument: (html: string, meta: StaticDocument) => string;
};

function assertNoInventedClaims(value: unknown) {
  if (!value || typeof value !== "object") {
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    expect(key).not.toMatch(/aggregateRating|review|price|streetAddress|telephone/i);
    assertNoInventedClaims(child);
  }
}

describe("structured data", () => {
  it("describes Simple Salon as scheduling software under development", () => {
    const home = pageGraph("/");
    const software = home["@graph"].find((node) => node["@type"] === "SoftwareApplication");

    expect(software).toMatchObject({
      name: "Simple Salon",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://hdainnovations.com/simplesalon/",
      creativeWorkStatus: "Under development",
    });
    expect(
      home["@graph"].some((node) => node["@type"] === "Organization" && node.name === "HDA Innovations"),
    ).toBe(true);

    for (const route of staticRoutes()) {
      assertNoInventedClaims(route.jsonLd);
      expect(route.canonical.startsWith("https://hdainnovations.com/simplesalon")).toBe(true);
    }
  });

  it("matches the homepage structured data shipped in index.html", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    const match = html.match(
      /<script type="application\/ld\+json" id="structured-data">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    expect(JSON.parse(match?.[1] ?? "")).toEqual(pageGraph("/"));
  });
});

describe("static html", () => {
  it("stamps a salon route on the canonical host", () => {
    const html = `<!doctype html><html><head><title>Old</title><script type="module" src="/simplesalon/assets/index-abc.js"></script></head><body><noscript>old</noscript></body></html>`;
    const route = staticRoutes().find((entry) => entry.path === "/sms");
    if (!route) {
      throw new Error("Missing SMS route");
    }
    const next = applyDocument(html, route);

    expect(next).toContain('href="https://hdainnovations.com/simplesalon/sms"');
    expect(next).toContain('src="/simplesalon/assets/index-abc.js"');
    expect(next).not.toContain("simplesalon.hdainnovations.com");
  });

  it("keeps the walkthrough document separate from the marketing shell", () => {
    expect(staticRoutes().some((route) => route.path === "/how-it-works")).toBe(false);
    const route = walkthroughRoute();
    const html = `<!doctype html><html><head><title>Salon Demo</title><link rel="preconnect" href="https://fonts.googleapis.com" /><script type="module" src="/simplesalon/how-it-works/assets/index-abc.js"></script></head><body></body></html>`;
    const next = annotateWalkthrough(html, route);

    expect(route.canonical).toBe("https://hdainnovations.com/simplesalon/how-it-works");
    expect(next).toContain("<title>How It Works | Simple Salon</title>");
    expect(next).toContain('href="https://hdainnovations.com/simplesalon/how-it-works"');
    expect(next).toContain('src="/simplesalon/how-it-works/assets/index-abc.js"');
    expect(next).toContain('rel="preconnect"');
    expect(next).not.toContain("amplifyapp.com");
  });
});
