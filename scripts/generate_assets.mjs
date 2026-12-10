import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const playwright = require("../public/website-duplicator/node_modules/playwright");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4321;
const BRAND_BG = "#1c1917";

// Helper to wait for HTTP server
function waitForServer(url, timeout = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    function check() {
      http
        .get(url, (res) => {
          if (res.statusCode === 200) {
            resolve(true);
          } else {
            setTimeout(check, 500);
          }
        })
        .on("error", () => {
          if (Date.now() - start > timeout) {
            reject(new Error("Server start timeout"));
          } else {
            setTimeout(check, 500);
          }
        });
    }
    check();
  });
}

// Construct a multi-resolution ICO file from PNG buffers
function createIco(images) {
  const count = images.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  for (const img of images) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(img.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...images.map((img) => img.buffer)]);
}

async function main() {
  const logoPath = path.join(rootDir, "public/Logo.png");
  if (!fs.existsSync(logoPath)) {
    throw new Error(`Official brand logo not found at ${logoPath}`);
  }
  const logoBase64 = fs.readFileSync(logoPath).toString("base64");
  const logoDataUri = `data:image/png;base64,${logoBase64}`;

  console.log("Starting Next.js production server for live landing page snapshot...");
  const server = spawn("npx.cmd", ["next", "start", "-p", String(PORT)], {
    cwd: rootDir,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, NODE_ENV: "production" },
  });

  try {
    await waitForServer(`http://localhost:${PORT}`);
    console.log(`Server is ready at http://localhost:${PORT}`);

    console.log("Launching Edge/Chromium browser...");
    const browser = await playwright.chromium.launch({
      executablePath: EDGE_PATH,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    // ==========================================
    // 1. Real Landing Page Hero Fold Snapshot
    // ==========================================
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });

    console.log("Navigating to home page for hero fold capture...");
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle" });

    await page.evaluate(async () => {
      await document.fonts.ready;
      window.scrollTo(0, 0);
    });

    await new Promise((r) => setTimeout(r, 1200));

    console.log("Capturing 1200x630 Hero Fold snapshot...");
    const ogPngBuffer = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    let quality = 82;
    let ogJpgBuffer = await page.screenshot({
      type: "jpeg",
      quality,
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    while (ogJpgBuffer.length > 108 * 1024 && quality > 40) {
      quality -= 5;
      ogJpgBuffer = await page.screenshot({
        type: "jpeg",
        quality,
        clip: { x: 0, y: 0, width: 1200, height: 630 },
      });
    }

    console.log(
      `Captured PNG: ${ogPngBuffer.length} bytes, JPEG: ${ogJpgBuffer.length} bytes (quality ${quality})`
    );

    fs.mkdirSync(path.join(rootDir, "public"), { recursive: true });
    fs.mkdirSync(path.join(rootDir, "src/app"), { recursive: true });

    fs.writeFileSync(path.join(rootDir, "public/og-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "public/og-image.jpg"), ogJpgBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/opengraph-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/twitter-image.png"), ogPngBuffer);
    await page.close();

    console.log("Saved real landing page OG snapshots to public/ and src/app/!");

    // ==========================================
    // 2. Complete App Icon & Favicon Suite (from public/Logo.png)
    // ==========================================
    console.log("Generating complete icon & favicon suite from official public/Logo.png...");

    async function renderLogoIcon(size, options = {}) {
      const { paddingPct = 0.1, roundedPct = 0.18, isMaskable = false } = options;
      const effectivePad = isMaskable ? 0.2 : paddingPct;
      const effectiveRadius = isMaskable ? 0 : Math.round(size * roundedPct);
      const padPx = Math.round(size * effectivePad);

      const iconPage = await browser.newPage({
        viewport: { width: size, height: size },
        deviceScaleFactor: 1,
      });

      await iconPage.setContent(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              html, body {
                width: ${size}px;
                height: ${size}px;
                background: transparent;
                overflow: hidden;
              }
              .badge {
                width: ${size}px;
                height: ${size}px;
                background: ${BRAND_BG};
                border-radius: ${effectiveRadius}px;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${padPx}px;
              }
              img {
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
                display: block;
              }
            </style>
          </head>
          <body>
            <div class="badge">
              <img src="${logoDataUri}" alt="ChitramTV" />
            </div>
          </body>
        </html>
      `);

      await iconPage.evaluate(async () => {
        const img = document.querySelector("img");
        if (img && !img.complete) {
          await new Promise((res) => {
            img.onload = res;
            img.onerror = res;
          });
        }
      });

      const buf = await iconPage.screenshot({
        type: "png",
        clip: { x: 0, y: 0, width: size, height: size },
        omitBackground: true,
      });
      await iconPage.close();
      return buf;
    }

    // Render all icon sizes
    const png16 = await renderLogoIcon(16, { paddingPct: 0.06, roundedPct: 0.18 });
    const png32 = await renderLogoIcon(32, { paddingPct: 0.08, roundedPct: 0.18 });
    const png48 = await renderLogoIcon(48, { paddingPct: 0.08, roundedPct: 0.18 });
    const png128 = await renderLogoIcon(128, { paddingPct: 0.1, roundedPct: 0.22 });
    const png150 = await renderLogoIcon(150, { paddingPct: 0.12, roundedPct: 0 });
    const png180 = await renderLogoIcon(180, { paddingPct: 0.11, roundedPct: 0 });
    const png192 = await renderLogoIcon(192, { paddingPct: 0.11, roundedPct: 0.18 });
    const png512 = await renderLogoIcon(512, { paddingPct: 0.11, roundedPct: 0.18 });

    const maskable192 = await renderLogoIcon(192, { isMaskable: true });
    const maskable512 = await renderLogoIcon(512, { isMaskable: true });

    fs.writeFileSync(path.join(rootDir, "public/favicon-16x16.png"), png16);
    fs.writeFileSync(path.join(rootDir, "public/favicon-32x32.png"), png32);
    fs.writeFileSync(path.join(rootDir, "public/mstile-150x150.png"), png150);
    fs.writeFileSync(path.join(rootDir, "public/apple-touch-icon.png"), png180);
    fs.writeFileSync(path.join(rootDir, "public/icon-192.png"), png192);
    fs.writeFileSync(path.join(rootDir, "public/icon-512.png"), png512);
    fs.writeFileSync(path.join(rootDir, "public/icon-maskable-192.png"), maskable192);
    fs.writeFileSync(path.join(rootDir, "public/icon-maskable-512.png"), maskable512);
    fs.writeFileSync(path.join(rootDir, "public/android-chrome-192x192.png"), png192);
    fs.writeFileSync(path.join(rootDir, "src/app/apple-icon.png"), png180);

    // Multi-resolution ICO (16, 32, 48)
    const icoBuffer = createIco([
      { width: 16, height: 16, buffer: png16 },
      { width: 32, height: 32, buffer: png32 },
      { width: 48, height: 48, buffer: png48 },
    ]);
    fs.writeFileSync(path.join(rootDir, "public/favicon.ico"), icoBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/favicon.ico"), icoBuffer);

    // Vector-wrapped favicon.svg using crisp 128x128 emblem
    const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect width="128" height="128" rx="28" fill="${BRAND_BG}"/>
  <image href="data:image/png;base64,${png128.toString("base64")}" width="128" height="128"/>
</svg>`;
    fs.writeFileSync(path.join(rootDir, "public/favicon.svg"), faviconSvg);
    fs.writeFileSync(path.join(rootDir, "src/app/icon.svg"), faviconSvg);

    // Generate true monochrome vector silhouette for safari-pinned-tab.svg
    // Traces the alpha mask of public/Logo.png onto a 64x64 grid as compact SVG <path> runs
    console.log("Tracing monochrome vector silhouette for safari-pinned-tab.svg...");
    const tracePage = await browser.newPage({ viewport: { width: 128, height: 128 } });
    const pinnedTabPath = await tracePage.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await new Promise((res) => {
        img.onload = res;
      });
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const pad = 4;
      const avail = size - pad * 2;
      const scale = Math.min(avail / img.width, avail / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      const x0 = (size - w) / 2;
      const y0 = (size - h) / 2;
      ctx.drawImage(img, x0, y0, w, h);
      const { data } = ctx.getImageData(0, 0, size, size);

      const parts = [];
      for (let y = 0; y < size; y++) {
        let runStart = -1;
        for (let x = 0; x <= size; x++) {
          const opaque = x < size && data[(y * size + x) * 4 + 3] > 110;
          if (opaque && runStart === -1) {
            runStart = x;
          } else if (!opaque && runStart !== -1) {
            const len = x - runStart;
            parts.push(`M${runStart} ${y}h${len}v1h-${len}z`);
            runStart = -1;
          }
        }
      }
      return parts.join("");
    }, logoDataUri);
    await tracePage.close();

    const safariPinnedSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path fill="#000000" d="${pinnedTabPath}"/>
</svg>`;
    fs.writeFileSync(path.join(rootDir, "public/safari-pinned-tab.svg"), safariPinnedSvg);

    // Windows browserconfig.xml synced with dark charcoal logo tile color
    const browserConfigXml = `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="/mstile-150x150.png"/>
      <TileColor>${BRAND_BG}</TileColor>
    </tile>
  </msapplication>
</browserconfig>`;
    fs.writeFileSync(path.join(rootDir, "public/browserconfig.xml"), browserConfigXml);

    console.log("All App Icons, Favicons, Safari Pinned Tab, and Windows configurations generated!");
    await browser.close();
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
