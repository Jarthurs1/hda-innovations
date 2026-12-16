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
    }
  });
});
