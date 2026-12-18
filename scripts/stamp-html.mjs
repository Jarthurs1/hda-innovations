import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const assetPattern =
  /<link rel="(?:stylesheet|modulepreload|icon|manifest)"[^>]*>|<script type="module"[^>]*><\/script>/g;

export function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function applyDocument(html, meta) {
  const preserved = [...html.matchAll(assetPattern)].map((match) => match[0]);
  if (!preserved.some((tag) => tag.startsWith("<script"))) {
    throw new Error("Built HTML is missing its module script.");
  }

  const json = JSON.stringify(meta.jsonLd).replaceAll("<", "\\u003c");
  const head = `<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="robots" content="${escapeHtml(meta.robots)}" />
    <meta name="theme-color" content="${escapeHtml(meta.themeColor)}" />
    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />
    <meta property="og:site_name" content="${escapeHtml(meta.siteName)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${escapeHtml(meta.image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(meta.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(meta.image)}" />
    <script type="application/ld+json" id="structured-data">${json}</script>
    ${preserved.join("\n    ")}
  </head>`;

  const next = html.replace(/<head>[\s\S]*?<\/head>/, head);
  return next.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>${escapeHtml(meta.noscript)}</noscript>`,
  );
}

function outputPath(indexHtml, routePath) {
  const root = path.dirname(indexHtml);
  if (routePath === "/") {
    return indexHtml;
  }
  const relative = routePath.replace(/^\//, "");
  if (relative.includes("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to stamp ${routePath}`);
  }
  return path.join(root, relative, "index.html");
}

export function annotateWalkthrough(html, meta) {
  if (!html.includes("<title>") || !html.includes('type="module"')) {
    throw new Error("Walkthrough HTML is missing its title or module script.");
  }

  const json = JSON.stringify(meta.jsonLd).replaceAll("<", "\\u003c");
  const tags = [
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(meta.siteName)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
    `<script type="application/ld+json" id="structured-data">${json}</script>`,
  ].join("\n    ");
  const titled = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  return titled.replace("</head>", `    ${tags}\n  </head>`);
}

export async function stampRoutes(indexHtml, routes) {
  const html = await readFile(indexHtml, "utf8");
  for (const route of routes) {
    const target = outputPath(indexHtml, route.path);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, applyDocument(html, route), "utf8");
  }
}
