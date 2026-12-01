/**
 * Runs after a production build on Netlify. Compares the new pages with the
 * live site and saves the changed URLs for netlify/functions/indexnow.mjs.
 * A problem here never stops the build.
 */
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const SITE = "https://theflowerclub.design";
const APP = process.env.INDEXNOW_APP_DIR ?? ".next/server/app";
const OUT = process.env.INDEXNOW_OUT ?? "public/indexnow-changes.json";

export const sitemapUrls = (xml) =>
  [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((match) => match[1]);

/** Title, description, and page content. Leaves out the shared menu, footer, and build files. */
export function pageContent(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
  if (!title || !main) throw new Error("Page content not found");
  const body = main
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    // Keep link targets and image descriptions, which are part of the content.
    .replace(/<[^>]+>/g, (tag) =>
      ` ${[...tag.matchAll(/\s(?:href|alt)="([^"]*)"/g)].map((match) => match[1]).join(" ")} `,
    )
    .replace(/\s+/g, " ")
    .trim();
  return JSON.stringify([title, description, body]);
}

async function live(url) {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

async function findChanges() {
  const next = sitemapUrls(await readFile(`${APP}/sitemap.xml.body`, "utf8"));
  const previousXml = await live(`${SITE}/sitemap.xml`);
  const previous = previousXml ? sitemapUrls(previousXml) : [];
  // Without both lists, every page would look new or removed.
  if (!next.length || !previous.length) throw new Error("Sitemap is empty");
  const changed = await Promise.all(
    next.map(async (url) => {
      const path = new URL(url).pathname;
      const file = path === "/" ? "index" : path.slice(1);
      const [built, current] = await Promise.all([
        readFile(`${APP}/${file}.html`, "utf8"),
        live(url),
      ]);
      return !current || pageContent(built) !== pageContent(current) ? url : null;
    }),
  );
  return [
    ...changed.filter(Boolean),
    ...previous.filter((url) => !next.includes(url)),
  ];
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.env.CONTEXT !== "production") {
    console.log("IndexNow: skipped, not a production build.");
  } else {
    try {
      const urls = await findChanges();
      await writeFile(
        OUT,
        JSON.stringify({ commit: process.env.COMMIT_REF ?? null, urls }),
      );
      console.log(`IndexNow: ${urls.length} changed page(s).`, urls);
    } catch (error) {
      console.warn("IndexNow: could not compare pages.", error.message);
    }
  }
}
