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

// Helper to wait for HTTP server
function waitForServer(url, timeout = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    function check() {
      http.get(url, (res) => {
        if (res.statusCode === 200) {
          resolve(true);
        } else {
          setTimeout(check, 500);
        }
      }).on("error", () => {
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

// Function to construct a multi-resolution ICO file from PNG buffers
function createIco(images) {
  // images: array of { width, height, buffer }
  const count = images.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // 1 = ICO
  header.writeUInt16LE(count, 4); // Number of images

  const dirEntries = [];
  for (const img of images) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // Color count
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(img.buffer.length, 8); // Size of image data
    entry.writeUInt32LE(offset, 12); // Offset of image data
    dirEntries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...images.map((img) => img.buffer)]);
}

async function main() {
  console.log("Starting Next.js production server for layout snapshot...");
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

    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });

    console.log("Navigating to home page for hero fold capture...");
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: "networkidle" });

    // Wait for fonts to load
    await page.evaluate(async () => {
      await document.fonts.ready;
      // Scroll to top
      window.scrollTo(0, 0);
    });

    // Short stabilization pause
    await new Promise((r) => setTimeout(r, 1000));

    console.log("Capturing 1200x630 Hero Fold snapshot...");
    // 1. Capture PNG snapshot (1200x630)
    const ogPngBuffer = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    // 2. Capture JPEG snapshot <110 KB
    let quality = 82;
    let ogJpgBuffer = await page.screenshot({
      type: "jpeg",
      quality,
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    while (ogJpgBuffer.length > 110 * 1024 && quality > 40) {
      quality -= 5;
      ogJpgBuffer = await page.screenshot({
        type: "jpeg",
        quality,
        clip: { x: 0, y: 0, width: 1200, height: 630 },
      });
    }

    console.log(`Captured PNG: ${ogPngBuffer.length} bytes, JPEG: ${ogJpgBuffer.length} bytes (quality ${quality})`);

    // Ensure output directories exist
    fs.mkdirSync(path.join(rootDir, "public"), { recursive: true });
    fs.mkdirSync(path.join(rootDir, "src/app"), { recursive: true });
    fs.mkdirSync(path.join(rootDir, "app"), { recursive: true });

    // Save OG images to required locations
    fs.writeFileSync(path.join(rootDir, "public/og-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "public/og-image.jpg"), ogJpgBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/opengraph-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/twitter-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "app/opengraph-image.png"), ogPngBuffer);
    fs.writeFileSync(path.join(rootDir, "app/twitter-image.png"), ogPngBuffer);

    console.log("Successfully wrote real layout OG images to public/ and app/!");

    // ==========================================
    // Requirement 2: App Icon & Favicon Suite
    // ==========================================
    console.log("Generating modern app icon & favicon suite...");

    // Render Brand Emblem SVG at various sizes
    // Brand Emblem: Dark square with rounded corners, red container, white play triangle, UK insignia
    function getSvgMarkup(size, isMaskable = false) {
      if (isMaskable) {
        // Maskable icon with 20% safe zone padding
        // Center content occupies 60% of width/height
        const pad = size * 0.18;
        const innerSize = size - pad * 2;
        const rx = innerSize * 0.22;
        return `
          <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            <rect width="${size}" height="${size}" fill="#0B101A" />
            <g transform="translate(${pad}, ${pad})">
              <rect width="${innerSize}" height="${innerSize}" rx="${rx}" fill="#dd0e1c" />
              <!-- Play Triangle -->
              <polygon points="${innerSize * 0.38},${innerSize * 0.30} ${innerSize * 0.72},${innerSize * 0.50} ${innerSize * 0.38},${innerSize * 0.70}" fill="#ffffff" />
              <!-- UK Union Badge subtle corner accent -->
              <circle cx="${innerSize * 0.78}" cy="${innerSize * 0.25}" r="${innerSize * 0.12}" fill="#1E3A8A" stroke="#0B101A" stroke-width="${innerSize * 0.02}"/>
              <path d="M${innerSize * 0.78} ${innerSize * 0.14}V${innerSize * 0.36}M${innerSize * 0.67} ${innerSize * 0.25}H${innerSize * 0.89}" stroke="white" stroke-width="${innerSize * 0.02}"/>
              <path d="M${innerSize * 0.70} ${innerSize * 0.17}L${innerSize * 0.86} ${innerSize * 0.33}M${innerSize * 0.86} ${innerSize * 0.17}L${innerSize * 0.70} ${innerSize * 0.33}" stroke="#dd0e1c" stroke-width="${innerSize * 0.012}"/>
            </g>
          </svg>
        `;
      }

      // Standard Icon
      const rx = size * 0.22;
      return `
        <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <rect width="${size}" height="${size}" fill="#0B101A" />
          <rect width="${size * 0.88}" height="${size * 0.88}" x="${size * 0.06}" y="${size * 0.06}" rx="${rx}" fill="#dd0e1c" />
          <!-- Play Triangle -->
          <polygon points="${size * 0.39},${size * 0.32} ${size * 0.70},${size * 0.50} ${size * 0.39},${size * 0.68}" fill="#ffffff" />
          <!-- UK Union Badge subtle corner accent -->
          <circle cx="${size * 0.76}" cy="${size * 0.26}" r="${size * 0.12}" fill="#1E3A8A" stroke="#0B101A" stroke-width="${size * 0.02}"/>
          <path d="M${size * 0.76} ${size * 0.15}V${size * 0.37}M${size * 0.65} ${size * 0.26}H${size * 0.87}" stroke="white" stroke-width="${size * 0.02}"/>
          <path d="M${size * 0.68} ${size * 0.18}L${size * 0.84} ${size * 0.34}M${size * 0.84} ${size * 0.18}L${size * 0.68} ${size * 0.34}" stroke="#dd0e1c" stroke-width="${size * 0.012}"/>
        </svg>
      `;
    }

    async function renderSvgToPng(svgString, width, height) {
      const iconPage = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
      });
      await iconPage.setContent(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { background: transparent; overflow: hidden; }
            </style>
          </head>
          <body>${svgString}</body>
        </html>
      `);
      const buf = await iconPage.screenshot({
        type: "png",
        clip: { x: 0, y: 0, width, height },
        omitBackground: true,
      });
      await iconPage.close();
      return buf;
    }

    // Render individual resolutions
    console.log("Rendering icon resolutions...");
    const png16 = await renderSvgToPng(getSvgMarkup(16), 16, 16);
    const png32 = await renderSvgToPng(getSvgMarkup(32), 32, 32);
    const png48 = await renderSvgToPng(getSvgMarkup(48), 48, 48);
    const png150 = await renderSvgToPng(getSvgMarkup(150), 150, 150);
    const png180 = await renderSvgToPng(getSvgMarkup(180), 180, 180);
    const png192 = await renderSvgToPng(getSvgMarkup(192), 192, 192);
    const png512 = await renderSvgToPng(getSvgMarkup(512), 512, 512);

    const maskable192 = await renderSvgToPng(getSvgMarkup(192, true), 192, 192);
    const maskable512 = await renderSvgToPng(getSvgMarkup(512, true), 512, 512);

    // Save PNG icons
    fs.writeFileSync(path.join(rootDir, "public/apple-touch-icon.png"), png180);
    fs.writeFileSync(path.join(rootDir, "public/icon-192.png"), png192);
    fs.writeFileSync(path.join(rootDir, "public/icon-512.png"), png512);
    fs.writeFileSync(path.join(rootDir, "public/icon-maskable-192.png"), maskable192);
    fs.writeFileSync(path.join(rootDir, "public/icon-maskable-512.png"), maskable512);
    fs.writeFileSync(path.join(rootDir, "public/mstile-150x150.png"), png150);
    fs.writeFileSync(path.join(rootDir, "public/favicon-16x16.png"), png16);
    fs.writeFileSync(path.join(rootDir, "public/favicon-32x32.png"), png32);
    fs.writeFileSync(path.join(rootDir, "public/android-chrome-192x192.png"), png192);

    // Also mirror to src/app/
    fs.writeFileSync(path.join(rootDir, "src/app/apple-icon.png"), png180);

    // Multi-resolution ICO (16, 32, 48)
    const icoBuffer = createIco([
      { width: 16, height: 16, buffer: png16 },
      { width: 32, height: 32, buffer: png32 },
      { width: 48, height: 48, buffer: png48 },
    ]);
    fs.writeFileSync(path.join(rootDir, "public/favicon.ico"), icoBuffer);
    fs.writeFileSync(path.join(rootDir, "src/app/favicon.ico"), icoBuffer);

    // Vector favicon.svg
    const vectorSvg = getSvgMarkup(64);
    fs.writeFileSync(path.join(rootDir, "public/favicon.svg"), vectorSvg.trim());
    fs.writeFileSync(path.join(rootDir, "src/app/icon.svg"), vectorSvg.trim());

    // Safari pinned tab SVG (Monochrome black silhouette on transparent)
    const safariPinnedSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="112" fill="black" />
  <polygon points="196,160 368,256 196,352" fill="white" />
</svg>
`.trim();
    fs.writeFileSync(path.join(rootDir, "public/safari-pinned-tab.svg"), safariPinnedSvg);

    // Windows browserconfig.xml
    const browserConfigXml = `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="/mstile-150x150.png"/>
      <TileColor>#dd0e1c</TileColor>
    </tile>
  </msapplication>
</browserconfig>`.trim();
    fs.writeFileSync(path.join(rootDir, "public/browserconfig.xml"), browserConfigXml);

    console.log("All App Icons, Favicons, and Windows configurations generated!");

    await browser.close();
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
