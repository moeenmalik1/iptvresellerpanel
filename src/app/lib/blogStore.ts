import { createClient, type RedisClientType } from "redis";

export interface BlogPostImage {
      url: string;
      alt: string;
      title: string;
      caption: string;
      description: string;
}

export interface BlogFaq {
      q: string;
      a: string;
}

export interface BlogPost {
      slug: string;
      locale: string;
      title: string;
      excerpt: string;
      content: string;
      category: string;
      readTime: string;
      focusKeyword: string;
      seoTitle: string;
      seoDescription: string;
      featuredImage: BlogPostImage | null;
      status: "draft" | "published";
      createdAt: string;
      updatedAt: string;
      publishedAt?: string | null;
      faqs: BlogFaq[];
      translationOrigin?: "ai" | "manual";
      translationSourceUpdatedAt?: string;
      translationSourceHash?: string;
      /**
       * For a non-English locale: the slug of the English article this post
       * was translated from. The slug itself is now localized per locale
       * (e.g. /es/guides/guia-creditos-gtv vs /en/guides/gtv-credits-guide),
       * so this is what actually ties a translation back to its source -
       * code should never assume two locales share one slug. Absent on
       * English posts, and on older translations saved before this field
       * existed (which do still share the English slug; see
       * getTranslatedPost below for the fallback that covers them).
       */
      sourceSlug?: string;
}

const INDEX_KEY = "admin_blog_index";

const indexMember = (locale: string, slug: string) => `${locale}:${slug}`;
const postKey = (locale: string, slug: string) => `admin_blog_post:${locale}:${slug}`;

// Reuse a single Redis connection across invocations in the same serverless
// instance instead of reconnecting on every request.
let clientPromise: Promise<RedisClientType> | null = null;

export function getClient(): Promise<RedisClientType> {
      if (!clientPromise) {
              const url = process.env.KV_REDIS_URL || process.env.REDIS_URL;
              if (!url) {
                        throw new Error(
                                    "KV_REDIS_URL is not set. Connect the Redis database to this project in Vercel (Storage tab)."
                                  );
              }
              const client: RedisClientType = createClient({ url });
              client.on("error", (err) => console.error("Redis client error:", err));
              clientPromise = client.connect().then(() => client);
      }
      return clientPromise;
}

export async function listPosts(): Promise<BlogPost[]> {
      const client = await getClient();
      const members = await client.sMembers(INDEX_KEY);
      if (!members || members.length === 0) return [];
    
      const posts = await Promise.all(
              members.map(async (member) => {
                        const sepIndex = member.indexOf(":");
                        const locale = member.slice(0, sepIndex);
                        const slug = member.slice(sepIndex + 1);
                        const raw = await client.get(postKey(locale, slug));
                        return raw ? (JSON.parse(raw) as BlogPost) : null;
              })
            );
    
      return posts
              .filter((p): p is BlogPost => Boolean(p))
              .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export async function getPost(locale: string, slug: string): Promise<BlogPost | null> {
      const client = await getClient();
      const raw = await client.get(postKey(locale, slug));
      return raw ? (JSON.parse(raw) as BlogPost) : null;
}

export async function savePost(post: BlogPost): Promise<void> {
      const client = await getClient();
      await client.set(postKey(post.locale, post.slug), JSON.stringify(post));
      await client.sAdd(INDEX_KEY, indexMember(post.locale, post.slug));
}

export async function deletePost(locale: string, slug: string): Promise<void> {
      const client = await getClient();
      await client.del(postKey(locale, slug));
      await client.sRem(INDEX_KEY, indexMember(locale, slug));
}

export async function getPublishedPosts(locale: string): Promise<BlogPost[]> {
      const all = await listPosts();
      return all.filter((p) => p.locale === locale && p.status === "published");
}

export async function slugExists(locale: string, slug: string): Promise<boolean> {
      const existing = await getPost(locale, slug);
      return Boolean(existing);
}

/**
 * Find the post in `locale` that is the translation of the English article
 * at `englishSlug` - regardless of what that translation's own slug is.
 * Matches on sourceSlug (how every post saved since per-locale slugs was
 * added identifies its source); falls back to a direct slug match for
 * older translations saved back when every locale still shared the
 * English article's slug.
 */
export async function getTranslatedPost(englishSlug: string, locale: string): Promise<BlogPost | null> {
      if (locale === "en") return getPost("en", englishSlug);
      const direct = await getPost(locale, englishSlug);
      if (direct && !direct.sourceSlug) return direct;
      const all = await listPosts();
      return (
              all.find((p) => p.locale === locale && p.sourceSlug === englishSlug) ??
              direct ??
              null
      );
}
