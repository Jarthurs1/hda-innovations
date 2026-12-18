import { describe, expect, it } from "vitest";
import { services } from "./services.ts";

describe("services", () => {
  it("keeps four consistent offerings and does not invent engagements", () => {
    expect(services.map((service) => service.title)).toEqual([
      "Custom Software Development",
      "Artificial Intelligence & Automation",
      "Cloud Solutions",
      "Technology & Product Consulting",
    ]);

    for (const service of services) {
      expect(service.summary.length).toBeGreaterThan(40);
      expect(service.includes.length).toBeGreaterThanOrEqual(3);
      expect(service.image.src).toMatch(/^\/services\/.+\.webp$/);
      expect(service.image.alt.length).toBeGreaterThan(20);
      expect(service.image.width).toBeGreaterThan(service.image.height);
      expect(service.image.height).toBeGreaterThan(0);
    }
  });
});
