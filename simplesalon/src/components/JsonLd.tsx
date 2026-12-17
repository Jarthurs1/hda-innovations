import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageGraph } from "../seo/graph.ts";

export function JsonLd() {
  const { pathname } = useLocation();

  useEffect(() => {
    const json = JSON.stringify(pageGraph(pathname)).replaceAll("<", "\\u003c");
    let element = document.getElementById("structured-data");
    if (!element) {
      element = document.createElement("script");
      element.id = "structured-data";
      element.setAttribute("type", "application/ld+json");
      document.head.appendChild(element);
    }
    element.textContent = json;
  }, [pathname]);

  return null;
}
