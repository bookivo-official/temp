import { copyFile, mkdir, readdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const build = new URL(".pages-build/", root);
const output = new URL("assets/", root);
await mkdir(output, { recursive: true });
for (const name of await readdir(new URL("assets/", build))) {
  await copyFile(new URL("assets/" + name, build), new URL(name, output));
}
// Pages serves these files directly from the main branch.
// Its fallback also starts the router on a bookmarked creator or product page.
for (const entry of ["index.html", "404.html"]) {
  await copyFile(new URL("index.html", build), new URL(entry, root));
}
