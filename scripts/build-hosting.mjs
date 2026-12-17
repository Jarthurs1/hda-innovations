import { spawn } from "node:child_process";
import { cp, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { stampRoutes } from "./stamp-html.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function run(cwd, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["--run", "build"], {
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
      reject(new Error(`build in ${cwd} exited with ${code}`));
    });
  });
}

await run(path.join(root, "corporate"), process.env);
await run(path.join(root, "simplesalon"), {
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
