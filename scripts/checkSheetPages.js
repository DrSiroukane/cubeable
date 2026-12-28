// Prints every cheat sheet in every language to A4 and US Letter via headless Chromium/Edge
// and checks that no sheet spills onto an extra page, overflows a 360px phone, or links to
// the wrong language. Run after `npm run build`: `node scripts/checkSheetPages.js`.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";

const DIST = join(process.cwd(), "dist");
const BROWSERS = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

const BROWSER = BROWSERS.find((candidate) => existsSync(candidate));
if (!BROWSER) {
  console.error("No Chromium/Edge browser found. Set CHROME_PATH.");
  process.exit(1);
}
if (!existsSync(join(DIST, "index.html"))) {
  console.error("dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

const PUZZLES = [
  "3",
  "2",
  "pyraminx",
  "skewb",
  "square1",
  "megaminx",
  "4",
  "5",
  "blind3",
  "blind2",
  "blind4",
  "blind5",
];
const LANGUAGES = ["en", "fr", "ar"];

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  let rel = url.pathname.replace(/^\/cubeable\/?/, "");
  if (!rel || rel.endsWith("/")) rel += "index.html";
  let file = join(DIST, rel);
  if (!existsSync(file)) file = join(DIST, "index.html");
  res.writeHead(200, {
    "Content-Type": MIME[extname(file)] ?? "application/octet-stream",
  });
  res.end(readFileSync(file));
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const debugPort = 9222 + Math.floor(Math.random() * 500);
const profileDir = mkdtempSync(join(tmpdir(), "sheet-page-check-"));

const browser = spawn(
  BROWSER,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--remote-allow-origins=*",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] }
);
browser.stderr.resume();

const waitForTarget = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      const list = await res.json();
      const page = list.find(
        (target) => target.type === "page" && target.webSocketDebuggerUrl
      );
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // Wait for DevTools listener.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Headless browser CDP did not start in time");
};

const countPdfPages = (base64) => {
  const text = Buffer.from(base64, "base64").toString("latin1");
  return (text.match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;
};

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text);
    }
    return res.result.value;
  }
}

let exitCode = 0;
try {
  const wsUrl = await waitForTarget();
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });
  const cdp = new Cdp(ws);
  await cdp.send("Page.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 360,
    height: 800,
    deviceScaleFactor: 1,
    mobile: true,
  });

  const failures = [];
  let totalChecked = 0;

  for (const lang of LANGUAGES) {
    const path = lang === "en" ? "/cubeable/" : `/cubeable/${lang}/`;
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}${path}` });
    await new Promise((resolve) => setTimeout(resolve, 700));
    await cdp.eval(
      `localStorage.setItem("rubiks-cube-language", JSON.stringify({ language: ${JSON.stringify(lang)} })); true;`
    );
    await cdp.send("Page.reload");
    await new Promise((resolve) => setTimeout(resolve, 900));
    await cdp.eval("document.fonts.ready.then(() => true)");
    process.stdout.write(`Checking ${lang}...\n`);

    for (const puzzle of PUZZLES) {
      await cdp.eval(
        `window.history.replaceState({ tab: "learn", screenId: ${JSON.stringify(`sheet${puzzle}`)} }, ""); window.dispatchEvent(new PopStateEvent("popstate")); true;`
      );
      for (let wait = 0; wait < 30; wait++) {
        const ready = await cdp.eval(
          "Boolean(document.querySelector('main[data-theme=\"light\"]'))"
        );
        if (ready) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      await new Promise((resolve) => setTimeout(resolve, 120));

      const sheetIds = await cdp.eval(`
        (() => {
          const select = document.querySelector("#sheet");
          return select ? [...select.options].map((o) => o.value) : ["single"];
        })()
      `);

      for (const sheetId of sheetIds) {
        if (sheetId !== "single") {
          await cdp.eval(`
            (() => {
              const select = document.querySelector("#sheet");
              const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
              setter.call(select, ${JSON.stringify(sheetId)});
              select.dispatchEvent(new Event("change", { bubbles: true }));
            })()
          `);
          await new Promise((resolve) => setTimeout(resolve, 100));
        }

        const metrics = await cdp.eval(`
          (() => {
            const main = document.querySelector('main[data-theme="light"]');
            const expected = main.children.length;
            const docOverflow = document.documentElement.scrollWidth - 360;
            const footers = [...main.querySelectorAll("footer")];
            const maxFooterRight = Math.max(0, ...footers.map((f) => Math.round(f.getBoundingClientRect().right)));
            const maxFooterScroll = Math.max(0, ...footers.map((f) => f.scrollWidth - f.clientWidth));
            const urls = [...main.querySelectorAll("footer span[dir='ltr']")].map((s) => s.textContent);
            return { expected, docOverflow, maxFooterRight, maxFooterScroll, urls };
          })()
        `);

        const a4 = await cdp.send("Page.printToPDF", {
          paperWidth: 8.27,
          paperHeight: 11.69,
          marginTop: 0,
          marginBottom: 0,
          marginLeft: 0,
          marginRight: 0,
          preferCSSPageSize: true,
          printBackground: true,
        });
        const a4Pages = countPdfPages(a4.data);

        const letter = await cdp.send("Page.printToPDF", {
          paperWidth: 8.5,
          paperHeight: 11,
          marginTop: 0,
          marginBottom: 0,
          marginLeft: 0,
          marginRight: 0,
          preferCSSPageSize: true,
          printBackground: true,
        });
        const letterPages = countPdfPages(letter.data);

        totalChecked++;
        const urlOk = metrics.urls.every((u) =>
          lang === "en" ? !/\/(fr|ar)\//.test(u) : u.includes(`/${lang}/`)
        );
        const mobileOverflow = Math.max(
          metrics.docOverflow,
          metrics.maxFooterRight - 360,
          metrics.maxFooterScroll
        );

        if (
          a4Pages !== metrics.expected ||
          letterPages !== metrics.expected ||
          mobileOverflow > 1 ||
          !urlOk
        ) {
          failures.push({
            lang,
            puzzle,
            sheetId,
            expected: metrics.expected,
            a4Pages,
            letterPages,
            mobileOverflow,
            urlOk,
          });
        }
      }
    }
  }

  console.log(
    `Checked ${totalChecked} sheets (A4 + US Letter + 360px mobile + localized URLs).`
  );
  if (failures.length > 0) {
    console.table(failures);
    exitCode = 1;
  } else {
    console.log("All sheets fit their exact page counts with zero overflow.");
  }
  ws.close();
} finally {
  browser.kill();
  if (process.platform === "win32" && browser.pid) {
    spawnSync("taskkill", ["/F", "/T", "/PID", String(browser.pid)], {
      stdio: "ignore",
    });
  }
  server.close();
  try {
    rmSync(profileDir, { recursive: true, force: true });
  } catch {
    // Ignore locked browser temp files on Windows.
  }
  process.exit(exitCode);
}
