import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductsPage } from "./ProductsPage.tsx";

describe("ProductsPage", () => {
  it("links to the live Simple Salon site and keeps the development badge", () => {
    render(
      <MemoryRouter>
        <ProductsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Practical software. Real-world solutions." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Under development")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore Simple Salon" })).toHaveAttribute(
      "href",
      "/simplesalon/",
    );
    expect(screen.queryByText(/simplesalon\.hdainnovations\.com/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/first product/i)).not.toBeInTheDocument();
  });
});
