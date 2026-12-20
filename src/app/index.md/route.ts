import { renderResume } from "@/lib/resume-text";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderResume("markdown"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
