import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { marked, Renderer } from "marked";

export async function readAbout() {
  // Read edits on refresh during development. Production uses the bundled text.
  const source =
    process.env.NODE_ENV === "development"
      ? await readFile(join(process.cwd(), "src/content/about.md"), "utf8")
      : process.env.ABOUT_MARKDOWN;
  if (!source) throw new Error("Missing homepage Markdown.");
  const tokens = marked.lexer(source);
  const heading = tokens.shift();
  if (heading?.type !== "heading" || heading.depth !== 1) {
    throw new Error("Start src/content/about.md with a # heading.");
  }

  // Only a standalone image in the introduction is a portrait.
  let portrait: { src: string; alt: string } | null = null;
  for (const block of tokens) {
    if (block.type === "heading") break;
    if (block.type !== "paragraph" || block.tokens?.length !== 1) continue;
    const image = block.tokens[0];
    if (image.type === "image") {
      portrait = { src: image.href, alt: image.text };
      tokens.splice(tokens.indexOf(block), 1);
      break;
    }
  }

  const renderer = new Renderer();
  renderer.html = () => "";
  marked.walkTokens(tokens, (token) => {
    if (token.type === "link" || token.type === "image") {
      if (!/^(?:https?:\/\/|mailto:|\/|#)/i.test(token.href)) token.href = "";
    }
  });

  return {
    name: heading.text,
    portrait,
    html: marked.parser(tokens, { renderer }),
  };
}
