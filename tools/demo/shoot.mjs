// Captures pages of the demo instance with headless Chrome over the DevTools protocol.
// usage: node shoot.mjs <base url> <auth.json> <out dir> <shots.json> <work dir> [language]
// Called by make_screenshots.py; see README.md.
import { spawn } from "node:child_process";
import fs from "node:fs";
const [BASE, authPath, outDir, shotsPath, workDir, LANGUAGE = "en"] = process.argv.slice(2);
const auth = JSON.parse(fs.readFileSync(authPath));
const shots = JSON.parse(fs.readFileSync(shotsPath));
const PRELUDE = "const all=(root=document,out=[])=>{for(const el of root.querySelectorAll('*')){out.push(el);if(el.shadowRoot)all(el.shadowRoot,out);}return out;};const byText=(t)=>all().find(e=>e.childElementCount===0&&e.textContent.trim()===t);const wait=(ms)=>new Promise(r=>setTimeout(r,ms));";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r = await fetch(BASE + "/auth/token", { method: "POST", body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: auth.refresh_token, client_id: BASE + "/" }) });
const tok = await r.json();
const tokens = { ...tok, refresh_token: auth.refresh_token, hassUrl: BASE, clientId: BASE + "/", expires: Date.now() + tok.expires_in * 1000 };
const profile = fs.mkdtempSync(workDir + "/chrome-");
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
try {
  let target;
  // Chrome picks a free port and writes it in its profile, so two runs at once never drive each other's pages.
  for (let i = 0; i < 80 && !target; i++) { await sleep(250); try { const port = fs.readFileSync(profile + "/DevToolsActivePort", "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {} }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res) => (ws.onopen = res));
  let id = 0; const waiting = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } };
  const send = (method, params = {}) => new Promise((res) => { waiting.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
  await send("Page.enable"); await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem("hassTokens", ${JSON.stringify(JSON.stringify(tokens))}); localStorage.setItem("dockedSidebar", '"always_hidden"'); localStorage.setItem("selectedLanguage", ${JSON.stringify(JSON.stringify(LANGUAGE))});` });
  for (const s of shots) {
    const w = s.width ?? 375, h = s.height ?? 812;
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 2, mobile: w < 600 });
    await send("Page.navigate", { url: BASE + s.path });
    await sleep(s.wait ?? 5000);
    if (s.js && (LANGUAGE === "en" || !s.js.includes("byText("))) { const res = await send("Runtime.evaluate", { expression: "(async()=>{"+PRELUDE+s.js+"})()", awaitPromise: true, returnByValue: true }); if (res.result?.exceptionDetails) console.log("js error", s.name, res.result.exceptionDetails.text); if (res.result?.result?.value) console.log(s.name, res.result.result.value); await sleep(s.after ?? 1200); }
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
    fs.writeFileSync(`${outDir}/${s.name}.jpg`, Buffer.from(shot.result.data, "base64"));
    console.log("saved", s.name);
  }
  ws.close();
} finally { chrome.kill(); await sleep(300); fs.rmSync(profile, { recursive: true, force: true }); }
