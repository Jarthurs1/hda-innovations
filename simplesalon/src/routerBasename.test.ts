import { describe, expect, it } from "vitest";
import { routerBasename } from "./routerBasename.ts";

describe("routerBasename", () => {
  it("stays at the site root for an independent build", () => {
    expect(routerBasename("/")).toBeUndefined();
  });

  it("strips the trailing slash used by the Vite base path", () => {
    expect(routerBasename("/simplesalon/")).toBe("/simplesalon");
  });
});
