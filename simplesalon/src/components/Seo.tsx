import { useEffect } from "react";
import { site, canonicalUrl } from "../config/site.ts";
import { socialImage } from "../seo/graph.ts";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export function Seo({ title, description, path, noIndex = false }: SeoProps) {
  const canonical = canonicalUrl(path);

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", site.productName);
    upsertMeta("property", "og:image", socialImage.url);
    upsertMeta("property", "og:image:width", String(socialImage.width));
    upsertMeta("property", "og:image:height", String(socialImage.height));
    upsertMeta("property", "og:image:alt", socialImage.alt);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", socialImage.url);
    upsertLink("canonical", canonical);
  }, [canonical, description, noIndex, title]);

  return null;
}
