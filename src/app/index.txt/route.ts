import { renderResume } from "@/lib/resume-text";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderResume("text"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
