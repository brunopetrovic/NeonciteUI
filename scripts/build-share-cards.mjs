// Run manually with Chromium installed when the site's visual identity changes.
// Committing these small cards keeps the Worker build independent of a browser.
import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";

async function data(path, type) {
  return "data:" + type + ";base64," + (await readFile(path)).toString("base64");
}

const font = await data(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  "font/woff2",
);
const stack = await data("public/stack.svg", "image/svg+xml");
const mark = await data("public/neoncite.svg", "image/svg+xml");
const cards = [
  ["home", "React UI for<br>technical teams", "Components, blocks and motion", "#ff2a9d"],
  ["components", "React<br>components", "Preview, customize and copy the source", "#00f0ff"],
  ["blocks", "Application<br>blocks", "Interactive previews and starter projects", "#ff2a9d"],
  ["docs", "Developer<br>guides", "Installation, theming and accessibility", "#00f0ff"],
  ["themes", "Theme<br>Builder", "Edit, preview and export design tokens", "#ff2a9d"],
  ["motion", "Motion<br>Lab", "Tune springs and export React or CSS", "#00f0ff"],
];

await mkdir("public/share", { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [name, title, subtitle, color] of cards) {
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
    @font-face {font-family:Inter;src:url(${font});font-weight:100 900}
    body{color:#f2f2f7;background:#000;margin:0;padding:72px;font-family:Inter,sans-serif}
    header{display:flex;align-items:center;font-size:38px;letter-spacing:-2px;font-weight:650}
    span{color:#9999a4;font-weight:480}
    header img{margin-right:14px;width:50px}
    h1{font-size:76px;font-weight:620;letter-spacing:-4px;line-height:1.04;margin:100px 0 30px}
    p{font-size:25px;color:#b8b8c2;letter-spacing:-.6px}
    b{display:block;width:68px;height:5px;margin-top:64px;background:${color};box-shadow:0 0 20px ${color}}
    .stack{position:absolute;right:-40px;top:44px;width:640px;z-index:-1}
    </style><header><img src="${mark}">Neoncite<span>/ui</span></header>
    <h1>${title}</h1><p>${subtitle}</p><b></b><img class="stack" src="${stack}">`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "public/share/" + name + ".jpg", quality: 92 });
  }
} finally {
  await browser.close();
}
