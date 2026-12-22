// Copies the site files into dist/ — the folder OmzzaCloud publishes.
// Add any new file or folder you create to SITE_FILES.
import { cpSync, mkdirSync, rmSync } from "node:fs";

const SITE_FILES = ["index.html", "style.css"];

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const file of SITE_FILES) {
  cpSync(file, `dist/${file}`, { recursive: true });
}
console.log(`Copied ${SITE_FILES.length} files to dist/`);
