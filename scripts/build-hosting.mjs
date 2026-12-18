import { spawn } from "node:child_process";
import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { annotateWalkthrough, stampRoutes } from "./stamp-html.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function run(command, args, cwd, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      env,
      stdio: "inherit",
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${command} ${args.join(" ")} in ${cwd} exited with ${code}`));
    });
  });
}

function buildSite(cwd, env, extraArgs = []) {
  return run(process.execPath, ["--run", "build", ...extraArgs], cwd, env);
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

// The product tour spacing and navigation focus are published from the current Salon Demo main branch.
async function walkthroughSource() {
  const sibling = path.resolve(root, "..", "Salon Demo");
  if (await exists(path.join(sibling, "package.json"))) {
    return sibling;
  }

  const dest = path.join(root, ".walkthrough-src");
  await rm(dest, { recursive: true, force: true });
  await run(
    "git",
    ["clone", "--depth", "1", "https://github.com/Jarthurs1/Salon-Demo.git", dest],
    root,
    process.env,
  );
  return dest;
}

async function installWalkthrough(cwd) {
  if (await exists(path.join(cwd, "node_modules"))) {
    return;
  }
  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  await run(npm, ["ci"], cwd, process.env);
}

await buildSite(path.join(root, "corporate"), process.env);
await buildSite(path.join(root, "simplesalon"), {
  ...process.env,
  VITE_BASE_PATH: "/simplesalon/",
});

const dist = path.join(root, "dist");
await rm(dist, { recursive: true, force: true });
await cp(path.join(root, "corporate", "dist"), dist, { recursive: true });
await cp(path.join(root, "simplesalon", "dist"), path.join(dist, "simplesalon"), {
  recursive: true,
});

const corporateIndex = await readFile(path.join(dist, "index.html"), "utf8");
const salonIndex = await readFile(path.join(dist, "simplesalon", "index.html"), "utf8");

if (!corporateIndex.includes("/assets/")) {
  throw new Error("Corporate index.html is missing its asset paths.");
}

if (!salonIndex.includes("/simplesalon/assets/")) {
  throw new Error("Simple Salon was not built with base path /simplesalon/.");
}

const corporateRoutes = await import(
  pathToFileURL(path.join(root, "corporate", "src", "seo", "graph.ts")).href
);
const salonRoutes = await import(
  pathToFileURL(path.join(root, "simplesalon", "src", "seo", "graph.ts")).href
);

await stampRoutes(path.join(dist, "index.html"), corporateRoutes.staticRoutes());
await stampRoutes(path.join(dist, "simplesalon", "index.html"), salonRoutes.staticRoutes());

const walkthroughDir = await walkthroughSource();
const walkthroughOut = path.join(root, ".walkthrough-dist");
await installWalkthrough(walkthroughDir);
await rm(walkthroughOut, { recursive: true, force: true });
await buildSite(
  walkthroughDir,
  {
    ...process.env,
    VITE_BASE_PATH: "/simplesalon/how-it-works/",
    VITE_OVERVIEW_PATH: "/simplesalon/",
  },
  ["--", "--outDir", walkthroughOut, "--emptyOutDir"],
);
await cp(walkthroughOut, path.join(dist, "simplesalon", "how-it-works"), {
  recursive: true,
});

const walkthroughIndex = path.join(dist, "simplesalon", "how-it-works", "index.html");
const walkthroughHtml = await readFile(walkthroughIndex, "utf8");
if (!walkthroughHtml.includes("/simplesalon/how-it-works/assets/")) {
  throw new Error("The stylist walkthrough was not built at /simplesalon/how-it-works/.");
}
const walkthroughMeta = salonRoutes.walkthroughRoute();
const annotatedWalkthrough = annotateWalkthrough(walkthroughHtml, walkthroughMeta);
await writeFile(walkthroughIndex, annotatedWalkthrough, "utf8");
for (const route of ["stylist", "paper-to-digital", "customer", "messaging"]) {
  const routeDir = path.join(dist, "simplesalon", "how-it-works", route);
  await mkdir(routeDir, { recursive: true });
  await writeFile(path.join(routeDir, "index.html"), annotatedWalkthrough, "utf8");
}
await rm(walkthroughOut, { recursive: true, force: true });
