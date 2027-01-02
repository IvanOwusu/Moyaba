import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const emblemPath = path.join(root, "public/logo-emblem.png");
const outDir = path.join(root, "public/og");

const pages = [
  { file: "home.png", kicker: "MOYABA", title: "Walk The Talk" },
  { file: "about.png", kicker: "About", title: "Walk The Talk" },
  { file: "programmes.png", kicker: "Programmes", title: "Five sectors" },
  { file: "news.png", kicker: "News", title: "Tech, Agri & Climate" },
  { file: "get-involved.png", kicker: "Get Involved", title: "Invest or partner" },
  { file: "contact.png", kicker: "Contact", title: "Connect with us" },
  { file: "education.png", kicker: "Programme", title: "Education" },
  { file: "hospitality.png", kicker: "Programme", title: "Hospitality" },
  { file: "agriculture.png", kicker: "Programme", title: "Agriculture" },
  { file: "energy.png", kicker: "Programme", title: "Energy" },
  { file: "integrated.png", kicker: "Programme", title: "Integrated" },
];

function htmlFor(page, emblemDataUrl, fraunces, nunito) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: Fraunces; src: url("${fraunces}") format("woff2"); font-weight: 700; }
  @font-face { font-family: Nunito; src: url("${nunito}") format("woff2"); font-weight: 800; }
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; }
  body {
    font-family: Nunito, sans-serif;
    background:
      radial-gradient(circle at 12% 18%, rgba(43,124,184,0.16), transparent 28%),
      radial-gradient(circle at 88% 82%, rgba(240,180,41,0.22), transparent 26%),
      #f7f4ec;
    color: #0f3d73;
  }
  .card {
    width: 1200px;
    height: 630px;
    padding: 48px 72px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .bar {
    position: absolute;
    left: 0; right: 0; top: 0;
    height: 14px;
    background: linear-gradient(90deg, #0f3d73, #2b7cb8, #1f7a32, #f0b429, #e0891a);
  }
  img { width: 168px; height: 168px; object-fit: contain; }
  .kicker {
    margin: 14px 0 0;
    color: #9a5410;
    font-size: 22px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 800;
  }
  h1 {
    margin: 8px 0 0;
    max-width: 980px;
    font-family: Fraunces, Georgia, serif;
    font-size: 54px;
    line-height: 1.05;
    color: #0a2a52;
  }
  .name {
    margin: 10px 0 0;
    max-width: 560px;
    font-size: 26px;
    line-height: 1.2;
    font-weight: 800;
    color: #0f3d73;
  }
  .sectors {
    margin: 14px 0 0;
    max-width: 560px;
    font-size: 20px;
    line-height: 1.3;
    font-weight: 800;
    color: #1f7a32;
  }
</style>
</head>
<body>
  <div class="bar"></div>
  <div class="card">
    <img src="${emblemDataUrl}" alt="" />
    <p class="kicker">${page.kicker}</p>
    <h1>${page.title}</h1>
    <p class="name">MOYABA Nkrumah<br />Neighborhood Stewardship Hub</p>
    <p class="sectors">Education · Hospitality · Agriculture<br />Energy · Integrated</p>
  </div>
</body>
</html>`;
}

async function loadPlaywright() {
  try {
    return require("/tmp/pw/node_modules/playwright-core");
  } catch {
    return require("playwright-core");
  }
}

const emblem = await readFile(emblemPath);
const emblemDataUrl = `data:image/png;base64,${emblem.toString("base64")}`;
const fraunces = pathToFile(
  path.join(root, "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2"),
);
const nunito = pathToFile(
  path.join(root, "node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2"),
);

function pathToFile(filePath) {
  return `file://${filePath}`;
}

await mkdir(outDir, { recursive: true });
const { chromium } = await loadPlaywright();
const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

for (const item of pages) {
  await page.setContent(htmlFor(item, emblemDataUrl, fraunces, nunito), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const shot = await page.screenshot({ type: "png" });
  const compressed = await sharp(shot).png({ compressionLevel: 9, palette: true, quality: 80 }).toBuffer();
  const target = path.join(outDir, item.file);
  await writeFile(target, compressed);
  const meta = await sharp(compressed).metadata();
  console.log(`${item.file} ${meta.width}x${meta.height} ${compressed.length} bytes`);
}

await browser.close();

const home = await readFile(path.join(outDir, "home.png"));
await writeFile(path.join(root, "public/og-image.png"), home);
console.log("wrote public/og-image.png");
