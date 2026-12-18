//opens a page in headless Edge or Chrome over the devtools protocol, takes the screenshots it asks for, returns what it reports
//used by walk.mjs; the browser is Edge or Chrome in the usual Windows places, or the path in the BROWSER variable
import { spawn } from "node:child_process";
import { existsSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

//find the browser
export function find_browser() {
  const usual = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"
  ];
  const wanted = process.env.BROWSER ? [process.env.BROWSER] : usual;
  return wanted.find(p => existsSync(p));
}

//the page sets window.__done when finished, window.__shot = {name, x, y, w, h} to ask for a screenshot, window.__result for the answer
export async function drive(url, out, width, height, max_minutes) {
  const browser = find_browser();
  if (!browser) throw new Error("no browser found: set the BROWSER variable to the path of msedge.exe or chrome.exe");
  mkdirSync(out, { recursive: true });
  const profile = resolve(out, "profile");
  rmSync(profile, { recursive: true, force: true });
  const port = 9300 + Math.floor(Math.random() * 400);
  const proc = spawn(browser, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`, "--hide-scrollbars", "--force-device-scale-factor=1", "about:blank"], { stdio: "ignore" });
  const pause = ms => new Promise(r => setTimeout(r, ms));

  //connect to the page
  let targets;
  for (let i = 0; i < 50; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.find(t => t.type === "page")) break; } catch {}
    await pause(200);
  }
  if (!targets) { proc.kill(); throw new Error("the browser did not start"); }
  const ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener("open", r));
  let id = 0;
  const waiting = new Map();
  ws.addEventListener("message", m => { const d = JSON.parse(m.data); if (waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } });
  const send = (method, params = {}) => new Promise(r => {
    const n = ++id;
    waiting.set(n, r);
    ws.send(JSON.stringify({ id: n, method, params }));
    setTimeout(() => { if (waiting.has(n)) { waiting.delete(n); r({}); } }, 20000);
  });
  const run = async expr => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result?.result?.value;

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: +width, height: +height, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: url });

  //wait for the page to finish, taking the screenshots it asks for
  const start = Date.now();
  let result = null;
  while (Date.now() - start < max_minutes * 60 * 1000) {
    await pause(150);
    const want = await run("window.__shot || null");
    if (want) {
      const img = await send("Page.captureScreenshot", { format: "png", clip: { x: want.x, y: want.y, width: want.w, height: want.h, scale: 1 } });
      if (img.result) writeFileSync(resolve(out, want.name + ".png"), Buffer.from(img.result.data, "base64"));
      await run("window.__shot = null");
    }
    if (await run("window.__done")) { result = await run("JSON.stringify(window.__result)"); break; }
  }
  ws.close();
  proc.kill();
  await pause(500);
  //the profile is only a scratch copy
  rmSync(profile, { recursive: true, force: true });
  if (result === null) throw new Error("the page did not finish in " + max_minutes + " minutes");
  return JSON.parse(result);
}
