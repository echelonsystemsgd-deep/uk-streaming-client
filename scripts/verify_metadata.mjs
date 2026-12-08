import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const CANONICAL_DOMAIN = "https://www.chitramtvstreaming.co.uk";

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    testsPassed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    testsFailed++;
  }
}

console.log("\n=======================================================");
console.log("CHITRAMTV UK — METADATA & ASSET INTEGRITY VERIFICATION");
console.log("=======================================================\n");

// ---------------------------------------------------------------------------
// TEST 1: Physical Asset Existence & Valid Byte Sizes
// ---------------------------------------------------------------------------
console.log("TEST 1: Physical Asset Existence & Valid Byte Sizes");

const requiredAssets = [
  { path: "public/og-image.png", minSize: 50000, maxSize: 5000000 },
  { path: "public/og-image.jpg", minSize: 10000, maxSize: 110 * 1024 }, // strictly <110 KB
  { path: "src/app/opengraph-image.png", minSize: 50000, maxSize: 5000000 },
  { path: "src/app/twitter-image.png", minSize: 50000, maxSize: 5000000 },
  { path: "public/favicon.ico", minSize: 500, maxSize: 100000 },
  { path: "public/favicon.svg", minSize: 100, maxSize: 50000 },
  { path: "public/apple-touch-icon.png", minSize: 1000, maxSize: 100000 },
  { path: "public/icon-192.png", minSize: 1000, maxSize: 100000 },
  { path: "public/icon-512.png", minSize: 2000, maxSize: 200000 },
  { path: "public/icon-maskable-192.png", minSize: 1000, maxSize: 100000 },
  { path: "public/icon-maskable-512.png", minSize: 2000, maxSize: 200000 },
  { path: "public/mstile-150x150.png", minSize: 500, maxSize: 100000 },
  { path: "public/browserconfig.xml", minSize: 50, maxSize: 10000 },
  { path: "public/safari-pinned-tab.svg", minSize: 50, maxSize: 10000 },
  { path: "public/site.webmanifest", minSize: 100, maxSize: 10000 },
  { path: "src/app/manifest.ts", minSize: 100, maxSize: 10000 },
];

for (const asset of requiredAssets) {
  const fullPath = path.join(rootDir, asset.path);
  const exists = fs.existsSync(fullPath);
  assert(exists, `Asset exists: ${asset.path}`);
  if (exists) {
    const stat = fs.statSync(fullPath);
    const sizeOk = stat.size >= asset.minSize && stat.size <= asset.maxSize;
    assert(
      sizeOk,
      `Asset size within limits: ${asset.path} (${stat.size} bytes; expected ${asset.minSize} - ${asset.maxSize} bytes)`
    );
  }
}

// ---------------------------------------------------------------------------
// TEST 2: Route-by-Route Metadata Matrix Verification
// ---------------------------------------------------------------------------
console.log("\nTEST 2: Route-by-Route Metadata Matrix Verification");

const routes = [
  { file: "src/app/layout.tsx", route: "/", canonical: CANONICAL_DOMAIN, isPublic: true },
  { file: "src/app/channels/layout.tsx", route: "/channels", canonical: `${CANONICAL_DOMAIN}/channels`, isPublic: true },
  { file: "src/app/buy-now/layout.tsx", route: "/buy-now", canonical: `${CANONICAL_DOMAIN}/buy-now`, isPublic: true },
  { file: "src/app/plans/layout.tsx", route: "/plans", canonical: `${CANONICAL_DOMAIN}/plans`, isPublic: true },
  { file: "src/app/setup-guide/layout.tsx", route: "/setup-guide", canonical: `${CANONICAL_DOMAIN}/setup-guide`, isPublic: true },
  { file: "src/app/why-us/layout.tsx", route: "/why-us", canonical: `${CANONICAL_DOMAIN}/why-us`, isPublic: true },
  { file: "src/app/features/layout.tsx", route: "/features", canonical: `${CANONICAL_DOMAIN}/features`, isPublic: true },
  { file: "src/app/download/layout.tsx", route: "/download", canonical: `${CANONICAL_DOMAIN}/download`, isPublic: true },
  { file: "src/app/faq/layout.tsx", route: "/faq", canonical: `${CANONICAL_DOMAIN}/faq`, isPublic: true },
  { file: "src/app/contact/layout.tsx", route: "/contact", canonical: `${CANONICAL_DOMAIN}/contact`, isPublic: true },
  { file: "src/app/about/layout.tsx", route: "/about", canonical: `${CANONICAL_DOMAIN}/about`, isPublic: true },
  { file: "src/app/refund-policy/layout.tsx", route: "/refund-policy", canonical: `${CANONICAL_DOMAIN}/refund-policy`, isPublic: true },
  { file: "src/app/terms/layout.tsx", route: "/terms", canonical: `${CANONICAL_DOMAIN}/terms`, isPublic: true },
  { file: "src/app/privacy/layout.tsx", route: "/privacy", canonical: `${CANONICAL_DOMAIN}/privacy`, isPublic: true },
  { file: "src/app/checkout/layout.tsx", route: "/checkout", canonical: `${CANONICAL_DOMAIN}/checkout`, isPublic: false },
  { file: "src/app/not-found.tsx", route: "/404", isPublic: false },
];

for (const r of routes) {
  const fullPath = path.join(rootDir, r.file);
  const exists = fs.existsSync(fullPath);
  assert(exists, `Route file exists: ${r.file}`);

  if (exists) {
    const content = fs.readFileSync(fullPath, "utf8");
    // Verify title presence
    const hasTitle = content.includes("title:");
    assert(hasTitle, `${r.route} exports title`);

    // Verify description presence
    const hasDescription = content.includes("description:");
    assert(hasDescription, `${r.route} exports description`);

    // Verify canonical URL
    if (r.canonical) {
      const hasCanonical = content.includes("canonical:") && (content.includes("siteUrl") || content.includes(r.canonical));
      assert(hasCanonical, `${r.route} points to canonical ${r.canonical}`);
    }

    // Verify robots rules
    if (r.isPublic) {
      const hasPublicRobots = content.includes("index: true") || content.includes("index:!0");
      assert(hasPublicRobots, `${r.route} public robots indexing is true`);
    } else {
      const hasNoindexRobots = content.includes("index: false") || content.includes("index:!1");
      assert(hasNoindexRobots, `${r.route} private/error robots indexing is false`);
    }
  }
}

// ---------------------------------------------------------------------------
// TEST 3: Domain Consistency Across robots.ts, sitemap.ts, and .env
// ---------------------------------------------------------------------------
console.log("\nTEST 3: Domain Consistency across robots.ts, sitemap.ts, and .env");

const siteUrlContent = fs.readFileSync(path.join(rootDir, "src/lib/site-url.ts"), "utf8");
assert(
  siteUrlContent.includes(CANONICAL_DOMAIN),
  `src/lib/site-url.ts contains canonical production fallback ${CANONICAL_DOMAIN}`
);

const robotsContent = fs.readFileSync(path.join(rootDir, "src/app/robots.ts"), "utf8");
assert(
  robotsContent.includes("getSiteUrl") || robotsContent.includes(CANONICAL_DOMAIN),
  `src/app/robots.ts uses getSiteUrl / canonical domain`
);

const sitemapContent = fs.readFileSync(path.join(rootDir, "src/app/sitemap.ts"), "utf8");
assert(
  sitemapContent.includes("getSiteUrl") || sitemapContent.includes(CANONICAL_DOMAIN),
  `src/app/sitemap.ts uses getSiteUrl / canonical domain`
);

const envExampleContent = fs.readFileSync(path.join(rootDir, ".env.example"), "utf8");
assert(
  envExampleContent.includes(`NEXT_PUBLIC_APP_URL=${CANONICAL_DOMAIN}`),
  `.env.example uses NEXT_PUBLIC_APP_URL=${CANONICAL_DOMAIN}`
);

if (fs.existsSync(path.join(rootDir, ".env"))) {
  const envContent = fs.readFileSync(path.join(rootDir, ".env"), "utf8");
  assert(
    envContent.includes(`NEXT_PUBLIC_APP_URL=${CANONICAL_DOMAIN}`),
    `.env uses NEXT_PUBLIC_APP_URL=${CANONICAL_DOMAIN}`
  );
}

// ---------------------------------------------------------------------------
// TEST 4: Brand Purity & Zero Boilerplate Traces
// ---------------------------------------------------------------------------
console.log("\nTEST 4: Brand Purity Scan for Unauthorized Boilerplate Keywords");

const forbiddenPatterns = [
  /\bcreate next app\b/i,
  /\bby vercel\b/i,
  /\bdeploy with vercel\b/i,
];

let boilerplateTraces = 0;
function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (
      entry.name === "node_modules" ||
      entry.name === ".next" ||
      entry.name === ".git" ||
      entry.name === "website-duplicator"
    ) {
      continue;
    }
    if (entry.isDirectory()) {
      scanDirectory(fullPath);
    } else if (
      entry.name.endsWith(".tsx") ||
      entry.name.endsWith(".ts") ||
      entry.name.endsWith(".html") ||
      entry.name.endsWith(".webmanifest")
    ) {
      const content = fs.readFileSync(fullPath, "utf8");
      for (const pattern of forbiddenPatterns) {
        if (pattern.test(content)) {
          console.error(`  ✗ Found forbidden boilerplate ${pattern} in ${path.relative(rootDir, fullPath)}`);
          boilerplateTraces++;
        }
      }
    }
  }
}

scanDirectory(path.join(rootDir, "src"));
scanDirectory(path.join(rootDir, "public"));
assert(boilerplateTraces === 0, `Zero unauthorized boilerplate traces detected across codebase (Found: ${boilerplateTraces})`);

// ---------------------------------------------------------------------------
// SUMMARY
// ---------------------------------------------------------------------------
console.log("\n=======================================================");
console.log(`VERIFICATION SUMMARY: ${testsPassed} passed, ${testsFailed} failed`);
console.log("=======================================================\n");

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log("All automated metadata and asset verification checks PASSED successfully!\n");
}
