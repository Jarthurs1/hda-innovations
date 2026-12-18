import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ProductsPage } from "./ProductsPage.tsx";

describe("ProductsPage", () => {
  it("presents Simple Salon with the calendar screenshot and product link", () => {
    render(
      <MemoryRouter>
        <ProductsPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Products" })).toBeInTheDocument();
    expect(screen.getByText("Currently in development")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Simple Salon" })).toBeInTheDocument();
    expect(
      screen.getByText("Scheduling and appointment management designed for independent stylists."),
    ).toBeInTheDocument();
    expect(screen.getByText("Simple appointment scheduling")).toBeInTheDocument();
    expect(
      screen.getByText("Appointment reminders, confirmations and rescheduling"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Under development")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore Simple Salon" })).toHaveAttribute(
      "href",
      "/simplesalon/",
    );
    expect(screen.getByRole("img", { name: /simple salon calendar/i })).toHaveAttribute(
      "src",
      "/simple-salon-calendar.webp",
    );
    expect(screen.queryByText(/illustrative schedule/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sample appointment/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/simplesalon\.hdainnovations\.com/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/first product/i)).not.toBeInTheDocument();
  });
});
