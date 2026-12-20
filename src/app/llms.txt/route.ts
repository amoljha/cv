import { RESUME_DATA } from "@/data/resume-data";
import { renderResume } from "@/lib/resume-text";

export const dynamic = "force-static";

export function GET() {
  const site = new URL(RESUME_DATA.personalWebsiteUrl).origin;
  const formats = `Read this CV as [plain text](${site}/index.txt) or [Markdown](${site}/index.md).`;
  return new Response(`${renderResume("markdown")}\n${formats}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
