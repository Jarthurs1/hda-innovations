import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { services } from "../content/services.ts";
import { pageGraph, serviceFacts, staticRoutes, type StaticDocument } from "./graph.ts";

const { applyDocument } = createRequire(import.meta.url)("../../../scripts/stamp-html.mjs") as {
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
  it("describes the organization, website, and services without invented claims", () => {
    const home = pageGraph("/");
    const servicePage = pageGraph("/services");
    const productPage = pageGraph("/products");

    expect(home["@graph"].map((node) => node["@type"])).toEqual([
      "Organization",
      "WebSite",
      "WebPage",
    ]);
    expect(servicePage["@graph"].filter((node) => node["@type"] === "Service")).toHaveLength(4);
    expect(productPage["@graph"].some((node) => node["@type"] === "SoftwareApplication")).toBe(
      true,
    );
    expect(serviceFacts.map((service) => service.name)).toEqual(services.map((service) => service.title));
    expect(serviceFacts.map((service) => service.description)).toEqual(
      services.map((service) => service.summary),
    );

    for (const route of staticRoutes()) {
      assertNoInventedClaims(route.jsonLd);
      expect(route.canonical.startsWith("https://hdainnovations.com")).toBe(true);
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
  it("stamps a route without dropping the built script", () => {
    const html = `<!doctype html><html><head><title>Old</title><link rel="icon" href="/favicon.svg" /><script type="module" src="/assets/index-abc.js"></script></head><body><div id="root"></div><noscript>old</noscript></body></html>`;
    const route = staticRoutes().find((entry) => entry.path === "/services");
    if (!route) {
      throw new Error("Missing services route");
    }
    const next = applyDocument(html, route);

    expect(next).toContain("<title>Technology Services | HDA Innovations</title>");
    expect(next).toContain('href="https://hdainnovations.com/services"');
    expect(next).toContain('src="/assets/index-abc.js"');
    expect(next).toContain('href="/favicon.svg"');
    expect(next).not.toContain("<title>Old</title>");
    expect(next).not.toContain("aggregateRating");
  });
});
