import { createHash } from "node:crypto";
import type { BlogPost } from "./blogStore";

export function blogSourceHash(post: BlogPost): string {
  const fields = {
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    readTime: post.readTime,
    focusKeyword: post.focusKeyword,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    featuredImage: post.featuredImage,
    faqs: post.faqs,
  };

  return createHash("sha256")
    .update(JSON.stringify(fields))
    .digest("hex");
}
