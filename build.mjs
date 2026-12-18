import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
const js = (await build({ entryPoints: ["src/main.jsx"], bundle: true, loader: { ".webp": "dataurl" }, minify: true, write: false, jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' } })).outputFiles[0].text.replace(/<\/script/g, "<\\/script");
const face = (fam, pkg, w, s = "normal") => `@font-face{font-family:${fam};font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-${s}.woff2`).toString("base64")}) format("woff2")}`;
const css = face("Righteous","righteous",400) + [400,500,700].map(w=>face("Inter","inter",w)).join("") + face("Inter","inter",400,"italic") + face("Inter","inter",700,"italic") + readFileSync("src/styles.css","utf8");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Designer Portfolio</title><meta name="claude:search" content="A scrolling portfolio website for a social media graphics designer. Sections animate in as visitors scroll through services, projects, reviews and contact in wine, gold and cream."><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
