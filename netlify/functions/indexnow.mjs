/**
 * Netlify runs this after a deploy succeeds. It sends the pages found by
 * scripts/indexnow-changes.mjs to Bing and the other IndexNow search engines.
 * The key is public. It matches public/<key>.txt and only confirms site ownership.
 */
const SITE = "https://theflowerclub.design";
const KEY = "621b9533b5112bf6b465ab2ce09debbd";

export default {
  async deploySucceeded({ deploy }) {
    if (deploy.context !== "production") return;

    // Only send pages after this deploy is the live version.
    let urls;
    for (let attempt = 0; attempt < 5 && !urls; attempt++) {
      if (attempt) await new Promise((resolve) => setTimeout(resolve, 3000));
      try {
        const response = await fetch(
          `${SITE}/indexnow-changes.json?deploy=${deploy.id}&try=${attempt}`,
          { cache: "no-store", signal: AbortSignal.timeout(2000) },
        );
        if (!response.ok) continue;
        const changes = await response.json();
        if (changes.commit && changes.commit === deploy.commitRef) urls = changes.urls;
      } catch (error) {
        console.warn("IndexNow: page list not ready.", error.message);
      }
    }
    if (!urls) {
      console.warn("IndexNow: no page list for this deploy. Nothing sent.");
      return;
    }
    if (!urls.length) {
      console.log("IndexNow: no pages changed. Nothing sent.");
      return;
    }

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE).host,
        key: KEY,
        keyLocation: `${SITE}/${KEY}.txt`,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(10000),
    });
    // 200 means received. 202 means received while the key is being checked.
    const log = response.ok ? console.log : console.error;
    log(`IndexNow: sent ${urls.length} page(s), status ${response.status}.`);
  },
};
