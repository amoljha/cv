import type { Metadata } from "next";
import { CommandMenu } from "@/components/command-menu";
import { RESUME_DATA } from "@/data/resume-data";
import { generateResumeStructuredData } from "@/lib/structured-data";
import { Education } from "../components/education";
import { Header } from "../components/header";
import { Projects } from "../components/projects";
import { Skills } from "../components/skills";
import { Summary } from "../components/summary";
import { WorkExperience } from "../components/work-experience";

const title = `Work | ${RESUME_DATA.name}`;
const workUrl = new URL("/work", RESUME_DATA.personalWebsiteUrl).href;

export const metadata: Metadata = {
  title: "Work",
  description: RESUME_DATA.about,
  alternates: {
    canonical: workUrl,
    types: { "text/markdown": "/index.md", "text/plain": "/index.txt" },
  },
  openGraph: {
    title,
    description: RESUME_DATA.about,
    type: "profile",
    url: workUrl,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${RESUME_DATA.name} — ${RESUME_DATA.about}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: RESUME_DATA.contact.social
      .find((link) => link.icon === "x")
      ?.url.replace("https://x.com/", "@"),
    title,
    description: RESUME_DATA.about,
    images: ["/opengraph-image"],
  },
};

/**
 * Transform social links for command menu
 */
function getCommandMenuLinks() {
  const links = [];

  if (RESUME_DATA.personalWebsiteUrl) {
    links.push({
      url: RESUME_DATA.personalWebsiteUrl,
      title: "Personal Website",
    });
  }

  if (RESUME_DATA.blogUrl) {
    links.push({
      url: RESUME_DATA.blogUrl,
      title: "Blog",
    });
  }

  return [
    ...links,
    ...RESUME_DATA.contact.social.map((socialMediaLink) => ({
      url: socialMediaLink.url,
      title: socialMediaLink.name,
    })),
  ];
}

export default function ResumePage() {
  const structuredData = { ...generateResumeStructuredData(), url: workUrl };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe for JSON-LD structured data
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main
        className="container relative mx-auto scroll-my-12 overflow-auto px-4 pb-4 pt-8 print:p-11 md:px-16 md:pb-16 md:pt-10"
        id="main-content"
      >
        <section
          className="mx-auto w-full max-w-2xl bg-background print:space-y-4 print:bg-white print:text-black"
          aria-label="Resume Content"
        >
          <div className="hidden print:block print:space-y-4">
            <Header />
            <Summary summary={RESUME_DATA.summary} />
          </div>

          <div className="space-y-8 print:space-y-4">
            <div className="animate-fade-in">
              <WorkExperience work={RESUME_DATA.work} />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "75ms" }}>
              <Education education={RESUME_DATA.education} />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "150ms" }}
            >
              <Skills skills={RESUME_DATA.skills} />
            </div>
            <div
              className="animate-fade-in"
              style={{ animationDelay: "225ms" }}
            >
              <Projects projects={RESUME_DATA.projects} />
            </div>
          </div>
        </section>

        <nav className="print:hidden" aria-label="Quick navigation">
          <CommandMenu links={getCommandMenuLinks()} />
        </nav>
      </main>
    </>
  );
}
