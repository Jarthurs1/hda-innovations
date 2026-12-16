import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { site } from "../config/site.ts";
import { ContactPage } from "./ContactPage.tsx";

describe("ContactPage", () => {
  it("shows the planned address without a form or a mailto link", () => {
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(site.email)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: site.email })).not.toBeInTheDocument();
    expect(screen.getByText(/does not include an inquiry form/i)).toBeInTheDocument();
    expect(document.querySelector("form")).toBeNull();
  });
});
