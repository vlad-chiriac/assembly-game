//walks every stage of index.html?check in headless Edge or Chrome, presses the main buttons, prints the findings (exit 1 if any)
//run: node tests/walk.mjs [width height]   (BROWSER=path to use another browser)
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { drive, find_browser } from "./drive.mjs";

const width = process.argv[2] || "1280";
const height = process.argv[3] || "720";
const here = dirname(fileURLToPath(import.meta.url));

//check the browser first
if (!find_browser()) {
  console.log("no browser found: set the BROWSER variable to the path of msedge.exe or chrome.exe");
  process.exit(1);
}

//copy the game with the walk script before </body>, in the temp folder (the repo is not touched)
const work = mkdtempSync(join(tmpdir(), "genome_walk_"));
const game = readFileSync(resolve(here, "../index.html"), "utf8");
const walk_script = readFileSync(resolve(here, "walk_page.js"), "utf8");
const end = game.lastIndexOf("</body>");
const copy = join(work, "walk.html");
writeFileSync(copy, game.slice(0, end) + "<script>\n" + walk_script + "\n</script>\n" + game.slice(end));

//run it
const start = Date.now();
const url = "file:///" + copy.replace(/\\/g, "/") + "?check";
const result = await drive(url, work, width, height, 9);
console.log("walk at " + width + " x " + height + ": " + result.stages + " stages, " + result.clicks + " clicks, " + Math.round((Date.now() - start) / 1000) + " s");
result.findings.forEach(f => console.log(f));
if (result.findings.length) console.log("screenshots of the stages with findings: " + work);
console.log(result.findings.length + " findings");
process.exit(result.findings.length ? 1 : 0);
