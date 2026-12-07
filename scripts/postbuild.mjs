// Post-build step for GitHub Pages:
// 1. Emits a real index.html per SPA route so deep links return HTTP 200
//    (instead of the 404.html fallback) with route-specific metadata.
// 2. Copies index.html to 404.html as the fallback for any remaining paths.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { cases } from "../src/content/cases.ts";

const dist = "dist";
const base = readFileSync(join(dist, "index.html"), "utf8");
const siteUrl = "https://georgebirman.com";

const slugs = { onlycandidate: "onlycandidate", "hestiva-platforms": "hestiva-platforms", "tanaruz-boats": "tanaruz-boats", rawidea: "raw-idea" };
import { meta } from "../src/content/meta.ts";
const routes = Object.entries(slugs).map(([route, slug]) => {
  const c = cases.find((x) => x.slug === slug);
  return { path: `project/${route}`, title: meta[route][0], description: meta[route][1], h1: c.title, p: c.oneLiner };
});

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const baseTitle = /<title>[^<]*<\/title>/;
const baseDescription = /(<meta\s+name="description"\s+content=")[^"]*(")/;

for (const route of routes) {
  const url = `${siteUrl}/${route.path}/`; // trailing slash: GitHub Pages 301s the bare path
  let html = base
    .replace(baseTitle, `<title>${route.title}</title>`)
    .replace(baseDescription, `$1${route.description}$2`)
    .replace(
      new RegExp(`(<link rel="canonical" href=")${escapeRe(siteUrl)}/(" />)`),
      `$1${url}$2`
    )
    .replace(
      new RegExp(`(property="og:url" content=")${escapeRe(siteUrl)}/(")`),
      `$1${url}$2`
    )
    .replace(
      /(property="og:title"\s+content=")[^"]*(")/,
      `$1${route.title}$2`
    )
    .replace(
      /(name="twitter:title"\s+content=")[^"]*(")/,
      `$1${route.title}$2`
    )
    .replace(
      /(property="og:description"\s+content=")[^"]*(")/,
      `$1${route.description}$2`
    )
    .replace(
      /(name="twitter:description"\s+content=")[^"]*(")/,
      `$1${route.description}$2`
    );

  html = html
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/, "")
    .replace(/(<div id="root">)[\s\S]*?(<\/div>\s*<\/body>)/, `$1\n      <h1>${route.h1}</h1>\n      <p>${route.p}</p>\n      <p><a href="/">Georgi Birman, home</a></p>\n    $2`);

  const dir = join(dist, route.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  console.log(`prerendered ${route.path}/index.html`);
}

copyFileSync(join(dist, "index.html"), join(dist, "404.html"));
console.log("copied 404.html");
