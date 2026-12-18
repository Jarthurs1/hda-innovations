import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Header } from "./Header.tsx";

describe("Header", () => {
  it("toggles the menu button for keyboard and pointer users", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls", "site-navigation");

    await user.click(button);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("marks the current page with a steel underline", () => {
    render(
      <MemoryRouter initialEntries={["/contact"]}>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Contact" })).toHaveClass(
      "text-steel",
      "after:bg-steel",
    );
    expect(screen.getByRole("link", { name: "Services" })).not.toHaveClass("after:bg-steel");
  });
});
