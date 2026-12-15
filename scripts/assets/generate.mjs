import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";
import { garmentSpecs, heroSpec } from "./specs.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const pub = path.join(root, "public");
const only = process.argv.slice(2);

const types = { ".js": "text/javascript", ".mjs": "text/javascript", ".html": "text/html" };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  let file;
  if (url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(`<!doctype html><html><body style="margin:0;background:transparent"><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/render.js"></script></body></html>`);
    return;
  }
  if (url.startsWith("/three/")) file = path.join(root, "node_modules", url);
  else file = path.join(here, url);
  if (!fs.existsSync(file)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

const W = 1000;
const Hh = 1250;

function productJobs() {
  const jobs = [];
  for (const [slug, spec] of Object.entries(garmentSpecs)) {
    const views = ["front", "threeq", "back", "detail"];
    views.forEach((view, i) => {
      jobs.push({ out: `images/products/${slug}/${slug}-${i + 1}.webp`, kind: "product", spec, view, w: W, h: Hh, alpha: true });
    });
  }
  return jobs;
}

const winterScene = (extra = {}) => ({
  kind: "editorial",
  bg: "#c9ccd1",
  floor: "#d9dbdf",
  fog: [3.5, 9],
  snow: 1400,
  lights: { key: 2.6, keyColor: "#f4f7ff", rimColor: "#b8c8ff", rim: 1.6, env: 0.45, sky: "#e8eefc", ground: "#9aa0aa" },
  exposure: 1.0,
  ...extra,
});

const summerScene = (extra = {}) => ({
  kind: "editorial",
  bg: "#e9dcc6",
  floor: "#e3d2b5",
  fog: [4, 11],
  lights: { key: 3.2, keyColor: "#fff1dc", keyPos: [2.6, 3.2, 1.4], rimColor: "#ffe2c2", rim: 1.0, env: 0.6, sky: "#fff6e8", ground: "#c9a983" },
  exposure: 0.92,
  ...extra,
});

function editorialJobs() {
  const S = garmentSpecs;
  return [
    { out: "images/hero/hero-fallback.webp", kind: "product", spec: heroSpec, view: "threeq", w: 1200, h: 1500, alpha: true },
    { out: "images/winter/winter-hero.webp", w: 2400, h: 1350, pos: [-0.2, 0.0, 3.9], target: [-0.2, -0.18, 0], fov: 30,
      ...winterScene({ items: [
        { mannequin: true, spec: S["polar-expedition-parka"], pos: [-0.25, 0, 0], yaw: 0.25 },
        { mannequin: true, spec: S["glacier-down-jacket"], pos: [0.75, 0, -0.6], yaw: -0.35 },
        { mannequin: true, spec: S["aurora-puffer-jacket"], pos: [1.6, 0, -1.3], yaw: -0.15 },
      ] }) },
    { out: "images/winter/winter-editorial-1.webp", w: 1200, h: 1600, pos: [0, -0.05, 3.9], target: [0, -0.15, 0], fov: 30,
      ...winterScene({ bg: "#1e2126", floor: "#25282e", fog: [3, 8], snow: 900, lights: { key: 3.0, keyPos: [-1.8, 2.8, 1.8], rimColor: "#9fb4ff", rim: 2.4, env: 0.35, sky: "#c8d2ea", ground: "#1a1c20" }, exposure: 1.0,
        items: [{ mannequin: true, spec: S["nordic-hooded-parka"], pos: [0, 0, 0], yaw: 0.35 }] }) },
    { out: "images/winter/winter-editorial-2.webp", w: 1200, h: 1600, pos: [0.0, 0.3, 1.9], target: [0, 0.35, 0], fov: 30,
      ...winterScene({ bg: "#d6d3cd", floor: "#d0ccc4", snow: 500, items: [{ mannequin: true, spec: S["frost-cropped-puffer"], pos: [0, 0, 0], yaw: -0.4 }] }) },
    { out: "images/summer/summer-hero.webp", w: 2400, h: 1350, pos: [-0.2, 0.0, 3.9], target: [-0.2, -0.18, 0], fov: 30,
      ...summerScene({ panels: [{ size: [1.4, 3, 0.05], pos: [1.9, 0.6, -1.6], color: "#d9c2a0", yaw: -0.3 }], items: [
        { mannequin: true, spec: S["riviera-linen-shirt"], pos: [-0.2, 0, 0], yaw: 0.25 },
        { mannequin: true, spec: S["capri-camp-shirt"], pos: [0.75, 0, -0.6], yaw: -0.3 },
        { mannequin: true, spec: S["coastline-windbreaker"], pos: [1.55, 0, -1.25], yaw: -0.1 },
      ] }) },
    { out: "images/summer/summer-editorial-1.webp", w: 1200, h: 1600, pos: [0, -0.05, 3.9], target: [0, -0.15, 0], fov: 30,
      ...summerScene({ bg: "#d7e2e4", floor: "#cfd9d6", lights: { key: 3.0, keyColor: "#fffaf0", keyPos: [2.2, 3, 2], rim: 0.8, env: 0.7, sky: "#ffffff", ground: "#b7c4c0" },
        items: [{ mannequin: true, spec: S["solstice-overshirt"], pos: [0, 0, 0], yaw: -0.3 }] }) },
    { out: "images/summer/summer-editorial-2.webp", w: 1200, h: 1600, pos: [0, 0.3, 1.9], target: [0, 0.35, 0], fov: 30,
      ...summerScene({ items: [{ mannequin: true, spec: S["marina-knit-polo"], pos: [0, 0, 0], yaw: 0.35 }] }) },
    { out: "images/campaigns/campaign-winter-2026.webp", w: 2400, h: 1350, pos: [0, 0.0, 4.4], target: [0, -0.15, 0], fov: 32,
      ...winterScene({ bg: "#121315", floor: "#17181b", fog: [3.5, 9], snow: 1600, snowColor: "#dfe6ff",
        lights: { key: 3.4, keyPos: [0.2, 3.5, 2.4], keyColor: "#ffffff", rimColor: "#8ea6ff", rim: 2.6, env: 0.3, sky: "#b9c4e0", ground: "#0c0c0e" },
        items: [
          { mannequin: true, spec: S["alpine-hooded-jacket"], pos: [-0.9, 0, -0.4], yaw: 0.45 },
          { mannequin: true, spec: heroSpec, pos: [0, 0, 0], yaw: 0 },
          { mannequin: true, spec: S["summit-quilted-jacket"], pos: [0.9, 0, -0.4], yaw: -0.45 },
        ] }) },
    { out: "images/campaigns/campaign-atelier.webp", w: 2400, h: 1350, pos: [0.2, 0.1, 3.4], target: [0.2, 0.0, 0], fov: 34,
      ...winterScene({ bg: "#d8d2c7", floor: "#cfc6b8", snow: 0, fog: [3, 9], lights: { key: 2.6, keyColor: "#fff4e6", keyPos: [1.5, 3, 2.5], rim: 0.8, env: 0.6, sky: "#fff8ee", ground: "#a89a86" },
        rail: { length: 2.9, x: 0, z: 0 },
        items: ["aurora-puffer-jacket", "glacier-down-jacket", "summit-quilted-jacket", "alpine-hooded-jacket", "metro-casual-jacket", "frost-cropped-puffer"].map((s, i) => ({ spec: S[s], hanger: true, pos: [-1.18 + i * 0.47, 0.0, 0], yaw: -0.9 + (i % 2) * 0.12 })) }) },
    { out: "images/about/about-studio.webp", w: 1600, h: 2000, pos: [0.0, 0.25, 3.0], target: [0, 0.0, 0], fov: 34,
      ...winterScene({ bg: "#2a2724", floor: "#2f2b27", snow: 0, fog: [2.5, 7], lights: { key: 2.8, keyColor: "#ffe9cf", keyPos: [-1.4, 3, 1.6], rimColor: "#ffd9b0", rim: 1.4, env: 0.35, sky: "#ffeedd", ground: "#1b1916" },
        rail: { length: 1.5, x: 0, z: 0 },
        items: ["nordic-hooded-parka", "riviera-linen-shirt", "breeze-bomber"].map((s, i) => ({ spec: S[s], hanger: true, pos: [-0.47 + i * 0.47, 0, 0], yaw: -1.0 + i * 0.1 })) }) },
    { out: "images/about/about-craft.webp", w: 1600, h: 2000, pos: [0.06, 0.48, 0.95], target: [0.0, 0.42, 0], fov: 30,
      ...winterScene({ bg: "#bdb7ad", floor: "#bdb7ad", snow: 0, lights: { key: 2.6, keyPos: [1.4, 2.4, 1.8], keyColor: "#fff6ea", env: 0.6 },
        items: [{ mannequin: true, spec: S["metro-casual-jacket"], pos: [0, 0, 0], yaw: -0.35 }] }) },
    { out: "images/about/about-vision.webp", w: 2400, h: 1350, pos: [0.45, 0.0, 4.0], target: [0.45, -0.18, 0], fov: 30,
      ...summerScene({ bg: "#cfc7ba", floor: "#c7bdae", items: [
        { mannequin: true, spec: S["breeze-bomber"], pos: [-0.3, 0, 0], yaw: 0.3 },
        { mannequin: true, spec: S["nordic-hooded-parka"], pos: [0.6, 0, -0.5], yaw: -0.25 },
        { mannequin: true, spec: S["solstice-overshirt"], pos: [1.45, 0, -1.1], yaw: -0.4 },
      ] }) },
  ];
}

function storyJobs() {
  const spec = heroSpec;
  const base = { kind: "story", w: 1200, h: 1600, alpha: true, pos: [0, 0.06, 4.8], target: [0, 0.05, 0], fov: 26, spec };
  return [
    { ...base, out: "images/animations/jacket-sequence/01-model.webp", mannequin: true },
    { ...base, out: "images/animations/jacket-sequence/02-jacket.webp", garment: true },
    { ...base, out: "images/animations/jacket-sequence/03-model-wearing.webp", mannequin: true, garment: true },
    { ...base, out: "images/animations/jacket-sequence/04-detail-collar.webp", mannequin: true, garment: true, pos: [0.12, 0.66, 0.95], target: [0, 0.58, 0], w: 1200, h: 1600 },
    { ...base, out: "images/animations/jacket-sequence/05-detail-zipper.webp", mannequin: true, garment: true, pos: [0.06, 0.36, 0.7], target: [0, 0.33, 0], w: 1200, h: 1600 },
    { ...base, out: "images/animations/jacket-sequence/06-detail-fabric.webp", mannequin: true, garment: true, pos: [0.3, 0.32, 0.62], target: [0.08, 0.26, 0.05], fov: 26, yaw: 0, w: 1200, h: 1600 },
    { ...base, out: "images/animations/jacket-sequence/07-detail-stitching.webp", mannequin: true, garment: true, pos: [0.5, 0.14, 0.6], target: [0.27, 0.07, 0.05], fov: 24, yaw: 0, w: 1200, h: 1600 },
  ];
}

async function main() {
  await new Promise((r) => server.listen(4519, r));
  const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  page.on("console", (m) => { if (m.type() === "error") console.error("[page]", m.text()); });
  page.on("pageerror", (e) => console.error("[pageerror]", e.message));
  await page.goto("http://localhost:4519/");
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });

  const all = [...editorialJobs(), ...storyJobs(), ...productJobs()];
  const jobs = only.length ? all.filter((j) => only.some((o) => j.out.includes(o))) : all;

  if (!only.length || only.includes("glb")) {
    const b64 = await page.evaluate((s) => window.exportGlb(s), heroSpec);
    const out = path.join(pub, "models/jacket/jacket.glb");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(b64, "base64"));
    console.log("wrote", out, (fs.statSync(out).size / 1024).toFixed(0) + "KB");
    for (const [slug, spec] of Object.entries(garmentSpecs)) {
      const data = await page.evaluate((s) => window.exportGlb(s), spec);
      const file = path.join(pub, `models/products/${slug}.glb`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, Buffer.from(data, "base64"));
      console.log("wrote", file, (fs.statSync(file).size / 1024).toFixed(0) + "KB");
    }
  }

  for (const job of jobs) {
    const t = Date.now();
    const url = await page.evaluate((j) => window.renderJob(j), job);
    const buf = Buffer.from(url.split(",")[1], "base64");
    const out = path.join(pub, job.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(buf).webp({ quality: 84, alphaQuality: 90, effort: 5 }).toFile(out);
    console.log("wrote", job.out, Date.now() - t + "ms");
  }

  if (!only.length || only.includes("og")) {
    const src = path.join(pub, "images/campaigns/campaign-winter-2026.webp");
    if (fs.existsSync(src)) {
      await sharp(src).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 86 }).toFile(path.join(pub, "images/og-image.jpg"));
      console.log("wrote images/og-image.jpg");
    }
  }

  await browser.close();
  server.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
