import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ServicesPage } from "./ServicesPage.tsx";

describe("ServicesPage", () => {
  it("places a compact illustration under each service heading", () => {
    render(
      <MemoryRouter>
        <ServicesPage />
      </MemoryRouter>,
    );

    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "Custom Software Development",
      "Artificial Intelligence & Automation",
      "Cloud Solutions",
      "Technology & Product Consulting",
    ]);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(4);
    for (const [index, image] of images.entries()) {
      expect(image).toHaveClass("w-[180px]", "aspect-video", "rounded-[6px]");
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
      expect(
        headings[index].compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }

    const articles = document.querySelectorAll("article");
    expect(articles).toHaveLength(4);
    for (const article of articles) {
      expect(article).toHaveClass("items-start", "py-6", "first:pt-0", "last:pb-0", "border-t");
    }
    expect(articles[0]).toHaveClass("first:border-t-0");
  });
});
