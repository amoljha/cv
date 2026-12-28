import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import type { RESUME_DATA } from "@/data/resume-data";
import { groupWorkByCompany } from "@/lib/work-history";

type WorkExperience = (typeof RESUME_DATA)["work"][number];
type WorkBadges = readonly string[];

interface BadgeListProps {
  badges: WorkBadges;
}

/**
 * Renders a list of badges for work experience
 * Handles both mobile and desktop layouts through className prop
 */
function BadgeList({ badges }: BadgeListProps) {
  if (badges.length === 0) return null;

  return (
    <ul className="flex list-none flex-wrap gap-1 p-0" aria-label="Focus areas">
      {badges.map((badge) => (
        <li key={badge}>
          <Badge
            variant="secondary"
            className="align-middle text-xs print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
          >
            {badge}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

interface WorkPeriodProps {
  start: WorkExperience["start"];
  end?: WorkExperience["end"];
}

/**
 * Displays the work period in a consistent format
 */
function WorkPeriod({ start, end }: WorkPeriodProps) {
  return (
    <div
      className="text-sm tabular-nums text-muted-foreground"
      title={`Employment period: ${start} to ${end ?? "Present"}`}
    >
      {start} - {end ?? "Present"}
    </div>
  );
}

interface CompanyLinkProps {
  company: WorkExperience["company"];
  link: WorkExperience["link"];
}

/**
 * Renders company name with optional link
 */
function CompanyLink({ company, link }: CompanyLinkProps) {
  return (
    <a
      className="hover:underline"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${company} company website`}
    >
      {company}
    </a>
  );
}

interface WorkExperienceItemProps {
  work: WorkExperience;
}

function WorkExperienceItem({ work }: WorkExperienceItemProps) {
  const { badges, title, start, end, description, highlights } = work;

  return (
    <div>
      <CardHeader className="break-after-avoid print:space-y-1">
        <div className="flex flex-col gap-x-2 sm:flex-row sm:items-baseline sm:justify-between print:flex-row print:justify-between">
          <h4 className="font-mono text-sm font-semibold print:text-[12px]">
            {title}
          </h4>
          <WorkPeriod start={start} end={end} />
        </div>
        <BadgeList badges={badges} />
      </CardHeader>

      <CardContent>
        <div className="mt-2 text-xs text-foreground/80 print:mt-1 print:text-[10px] text-pretty">
          {description}
          {highlights && highlights.length > 0 && (
            <ul className="list-inside list-disc">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </div>
  );
}

interface WorkExperienceProps {
  work: (typeof RESUME_DATA)["work"];
}

/**
 * Main work experience section component
 * Renders a list of work experiences in chronological order
 */
export function WorkExperience({ work }: WorkExperienceProps) {
  return (
    <Section>
      <h1 className="text-xl font-bold print:hidden" id="work-experience">
        Work
      </h1>
      <h2 className="hidden text-xl font-bold print:block">Work Experience</h2>
      <div className="space-y-4 print:space-y-2">
        {groupWorkByCompany(work).map(({ company, link, roles }) => (
          <article key={`${company}-${roles[0].start}`}>
            <Card className="border-none py-1 print:py-0">
              <h3 className="mb-2 break-after-avoid text-base font-semibold leading-none print:mb-1 print:text-sm">
                <CompanyLink company={company} link={link} />
              </h3>
              <div className="space-y-4 print:space-y-2">
                {roles.map((role) => (
                  <WorkExperienceItem
                    key={`${role.title}-${role.start}`}
                    work={role}
                  />
                ))}
              </div>
            </Card>
          </article>
        ))}
      </div>
    </Section>
  );
}
