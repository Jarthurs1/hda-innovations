/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "../config/site.ts";
import { navPages, sitemapPages } from "./pages.ts";

describe("public routes", () => {
  it("exposes the primary navigation", () => {
    expect(navPages.map((page) => page.label)).toEqual([
      "Home",
      "Services",
      "Products",
      "About",
      "Contact",
    ]);
  });

  it("matches the sitemap and robots file", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");

    for (const page of sitemapPages) {
      const loc = page.path === "/" ? `${site.origin}/` : `${site.origin}${page.path}`;
      expect(sitemap).toContain(`<loc>${loc}</loc>`);
    }

    expect(robots).toContain(`Sitemap: ${site.origin}/sitemap.xml`);
    expect(sitemap).toContain("<loc>https://hdainnovations.com/simplesalon/</loc>");
    expect(sitemap).toContain("<loc>https://hdainnovations.com/simplesalon/how-it-works</loc>");
    expect(sitemap).toContain("<loc>https://hdainnovations.com/simplesalon/sms</loc>");
    expect(sitemap).not.toContain("simplesalon.hdainnovations.com");
    expect(sitemap).not.toContain("amplifyapp.com");
    expect(sitemap).not.toContain("#");
  });
});
