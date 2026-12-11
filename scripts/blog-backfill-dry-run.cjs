const { createClient } = require("redis");

const LOCALES = ["en-gb", "en-au", "es", "fr", "pt", "sv", "no"];

async function main() {
  const url = process.env.KV_REDIS_URL || process.env.REDIS_URL;

  if (!url) {
    console.log("DRY RUN: Redis credentials not available.");
    console.log("No connection attempted. No data changed.");
    return;
  }

  const client = createClient({ url });

  try {
    await client.connect();

    const keys = [];
    for await (const key of client.scanIterator({
      MATCH: "admin_blog_post:*",
      COUNT: 100
    })) {
      keys.push(key);
    }

    const posts = [];

    for (const key of keys) {
      const raw = await client.get(key);
      if (!raw) continue;

      try {
        posts.push(JSON.parse(raw));
      } catch {
        console.log("Skipped invalid JSON record.");
      }
    }

    const english = posts.filter(
      p => p.locale === "en" && p.status === "published"
    );

    console.log("Published English admin blogs:", english.length);

    let missingCount = 0;

    for (const post of english) {
      const missing = [];
      const drafts = [];

      for (const locale of LOCALES) {
        const existing = posts.find(p =>
          p.locale === locale && p.slug === post.slug
        );

        if (!existing) {
          missing.push(locale);
        } else if (existing.status !== "published") {
          drafts.push(locale);
        }
      }

      if (missing.length || drafts.length) {
        console.log(`${post.slug}:`);
        if (missing.length) console.log(`  Missing: ${missing.join(", ")}`);
        if (drafts.length) console.log(`  Existing drafts (preserve): ${drafts.join(", ")}`);
        missingCount += missing.length;
      }
    }

    console.log("Total unpublished locale versions:", missingCount);
    console.log("DRY RUN ONLY: No data written.");

  } finally {
    if (client.isOpen) await client.quit();
  }
}

main().catch(error => {
  console.error("Dry run failed:", error.message);
  process.exitCode = 1;
});
