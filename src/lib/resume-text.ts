import { RESUME_DATA as cv } from "@/data/resume-data";
import { groupWorkByCompany } from "@/lib/work-history";

export function renderResume(format: "markdown" | "text") {
  const markdown = format === "markdown";
  const heading = (level: number, title: string) =>
    markdown ? `${"#".repeat(level)} ${title}` : title;
  const link = (label: string, url: string) =>
    markdown ? `[${label}](${url})` : `${label}: ${url}`;

  const blocks = [
    heading(1, cv.name),
    cv.about,
    [cv.location, cv.contact.email, cv.personalWebsiteUrl].join(" · "),
    [
      ...(cv.blogUrl ? [{ name: "Blog", url: cv.blogUrl }] : []),
      ...cv.contact.social,
    ]
      .map(({ name, url }) => link(name, url))
      .join(" · "),
    cv.summary,
    heading(2, "Experience"),
  ];
  for (const { company, link: url, roles } of groupWorkByCompany(cv.work)) {
    blocks.push(heading(3, markdown ? link(company, url) : company));
    for (const job of roles) {
      blocks.push(
        heading(4, job.title),
        [`${job.start} – ${job.end ?? "Present"}`, ...job.badges].join(" · "),
        job.description
      );
      if (job.highlights?.length) {
        blocks.push(job.highlights.map((item) => `- ${item}`).join("\n"));
      }
    }
  }
  blocks.push(heading(2, "Education"));
  for (const degree of cv.education) {
    blocks.push(
      `${degree.school} · ${degree.degree} (${degree.start} – ${degree.end})`
    );
  }
  blocks.push(heading(2, "Skills"), cv.skills.join(", "));
  if (cv.projects.length) blocks.push(heading(2, "Projects"));
  for (const project of cv.projects) {
    blocks.push(
      heading(
        3,
        project.link ? link(project.title, project.link.href) : project.title
      ),
      project.description,
      project.techStack.join(", ")
    );
  }
  return `${blocks.join("\n\n")}\n`;
}
