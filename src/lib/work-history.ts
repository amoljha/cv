import type { ResumeData } from "@/lib/types";

type Role = ResumeData["work"][number];

// Keep separate stints distinct if another employer appears between them.
export function groupWorkByCompany(work: readonly Role[]) {
  const groups: { company: string; link: string; roles: Role[] }[] = [];
  for (const role of work) {
    const last = groups.at(-1);
    if (last && last.company === role.company && last.link === role.link) {
      last.roles.push(role);
    } else {
      groups.push({ company: role.company, link: role.link, roles: [role] });
    }
  }
  return groups;
}
