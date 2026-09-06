import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

/** Published posts, newest first. Drafts are kept in `astro dev` only. */
export async function getPosts(): Promise<BlogPost[]> {
  const posts = await getCollection("blog", ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );

  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTags(): Promise<string[]> {
  const posts = await getPosts();
  return [...new Set(posts.flatMap((p) => p.data.tags))].sort();
}

export async function getAdjacent(id: string) {
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.id === id);
  return {
    newer: i > 0 ? posts[i - 1] : null,
    older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null,
  };
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? "").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
