import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(`.next/server/app/${file}`, "utf8");
const home = read("index.html");
const work = read("work.html");
const profile = JSON.parse(
  work.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1] ?? "null",
);
assert.equal(profile?.["@type"], "ProfilePage");
const { name, url, jobTitle } = profile.mainEntity;
assert.equal(profile.url, `${url}/work`);
assert.ok(!home.includes('type="application/ld+json"'));
const sitemap = read("sitemap.xml.body");
for (const [html, canonical, title] of [[home, url, name], [work, profile.url, `Work | ${name}`]]) {
  assert.ok(html.includes(`<title>${title}</title>`));
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  assert.ok(html.includes(`property="og:image" content="${url}/opengraph-image`));
  assert.ok(html.includes(`name="twitter:image" content="${url}/opengraph-image`));
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
}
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
