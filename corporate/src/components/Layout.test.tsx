import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AboutPage } from "../pages/AboutPage.tsx";
import { ContactPage } from "../pages/ContactPage.tsx";
import { HomePage } from "../pages/HomePage.tsx";
import { Layout } from "./Layout.tsx";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
  return document.getElementById("main");
}

describe("Layout", () => {
  it("fills interior pages with the shared paper background down to the footer", () => {
    const main = renderAt("/about");
    expect(main).toHaveClass("bg-paper", "flex-1");
    expect(main?.querySelector("header")).toHaveClass("bg-warm", "h-20");
    expect(main?.querySelector("section")).toHaveClass("bg-paper", "flex-1");
  });

  it("fills the contact page to the viewport without clipping", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/contact"]}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
    const shell = container.firstElementChild;

    expect(shell).toHaveClass("flex", "min-h-dvh", "flex-col");
    expect(shell).not.toHaveClass("overflow-hidden", "h-dvh");
  });

  it("leaves the homepage surface unchanged", () => {
    const main = renderAt("/");
    expect(main).not.toHaveClass("bg-paper");
  });
});
