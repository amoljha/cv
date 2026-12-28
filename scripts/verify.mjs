import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(`.next/server/app/${file}`, "utf8");
const html = read("work.html");
const profile = JSON.parse(
  html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1] ?? "null",
);
assert.equal(profile?.["@type"], "ProfilePage");
const { name, url, jobTitle } = profile.mainEntity;
assert.equal(profile.url, `${url}/work`);
assert.ok(html.includes(`rel="canonical" href="${profile.url}"`));
assert.ok(html.includes(`property="og:image" content="${url}/opengraph-image`));
assert.ok(read("sitemap.xml.body").includes(`<loc>${profile.url}</loc>`));
assert.ok(!existsSync("public/robots.txt"), "Static robots.txt shadows the generated route");
assert.ok(read("robots.txt.body").includes(`Sitemap: ${url}/sitemap.xml`));

const markdown = read("index.md.body");
const text = read("index.txt.body");
assert.ok(markdown.startsWith(`# ${name}\n`));
assert.ok(text.startsWith(`${name}\n`));
const llms = read("llms.txt.body");
assert.ok(llms.startsWith(markdown));
for (const route of ["index.md", "index.txt"]) {
  assert.ok(llms.includes(`${url}/${route}`));
}
for (const [route, type] of [["index.md", "markdown"], ["index.txt", "plain"], ["llms.txt", "plain"]]) {
  const { headers } = JSON.parse(read(`${route}.meta`));
  assert.equal(headers["content-type"], `text/${type}; charset=utf-8`);
}
for (const content of [text, markdown]) {
  for (const item of [url, jobTitle, ...profile.mainEntity.knowsAbout]) {
    assert.ok(content.includes(item), `Missing résumé detail: ${item}`);
  }
  assert.ok(!content.includes(profile.mainEntity.contactPoint.telephone));
}
console.log("Verified résumé exports, profile metadata, sitemap and robots.txt.");
