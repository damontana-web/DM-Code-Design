import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"products">;

/** Published projects, sorted by `order`. Drafts are included only in `astro dev`. */
export async function getProjects(): Promise<Project[]> {
  const showDrafts = import.meta.env.DEV;
  const entries = await getCollection(
    "products",
    ({ id, data }) => id.startsWith("en/") && (showDrafts || !data.draft),
  );
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function projectSlug(project: Project): string {
  return project.id.replace(/^en\//, "");
}
