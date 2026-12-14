// Fails the production build if a page that would ship still contains a placeholder.
// Draft service entries are allowed to keep TODO (D). Pricing is never a draft.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

async function filesUnder(dir, prefix) {
  let names;
  try {
    names = await readdir(dir);
  } catch {
    return [];
  }
  const out = [];
  for (const name of names) {
    if (!name.endsWith(".md") && !name.endsWith(".mdx") && !name.endsWith(".astro")) continue;
    if (prefix && !name.startsWith(prefix)) continue;
    out.push(join(dir, name));
  }
  return out;
}

const hits = [];

for (const file of await filesUnder("src/content/services")) {
  const text = await readFile(file, "utf8");
  const draft = /^draft:\s*true\s*$/m.test(text);
  if (!draft && text.includes("TODO (D)")) hits.push(file);
}

for (const file of await filesUnder("src/pages", "pricing")) {
  const text = await readFile(file, "utf8");
  if (text.includes("TODO (D)")) hits.push(file);
}

if (hits.length) {
  console.error("Build blocked. Remove TODO (D) before this can ship:");
  for (const file of hits) console.error(`  ${file}`);
  process.exit(1);
}
