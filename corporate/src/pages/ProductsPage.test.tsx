import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductsPage } from "./ProductsPage.tsx";

describe("ProductsPage", () => {
  it("links to the published Simple Salon site without linking the future hostname", () => {
    render(
      <MemoryRouter>
        <ProductsPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Open the Simple Salon website" })).toHaveAttribute(
      "href",
      "/simplesalon/",
    );
    expect(screen.getByText("simplesalon.hdainnovations.com")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "simplesalon.hdainnovations.com" })).toBeNull();
  });
});
