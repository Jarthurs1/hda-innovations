import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { ServicesPage } from "./ServicesPage.tsx";

describe("ServicesPage", () => {
  it("places a compact illustration above each service heading", () => {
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
      "Business Process Improvement",
    ]);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(4);
    for (const [index, image] of images.entries()) {
      expect(image).toHaveClass("w-[140px]", "aspect-video", "rounded-[6px]");
      expect(image).toHaveAttribute("width");
      expect(image).toHaveAttribute("height");
      expect(headings[index]).toHaveClass("text-2xl", "leading-[1.2]", "font-serif", "text-navy-900");
      expect(
        image.compareDocumentPosition(headings[index]) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }

    const articles = document.querySelectorAll("article");
    expect(articles).toHaveLength(4);
    for (const article of articles) {
      expect(article).toHaveClass(
        "items-start",
        "gap-8",
        "py-6",
        "first:pt-0",
        "last:pb-0",
        "border-t",
        "lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]",
      );
    }
    expect(articles[0]).toHaveClass("first:border-t-0");
    expect(screen.getAllByRole("heading", { level: 3, name: "Capabilities" })).toHaveLength(4);
    expect(articles[0].parentElement).toHaveClass("pt-8");
  });
});
