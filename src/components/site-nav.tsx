"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteNav({ blogUrl }: { blogUrl?: string }) {
  const pathname = usePathname();

  return (
    <header className="container px-4 pt-5 print:hidden md:px-16 md:pt-8">
      <div className="mx-auto flex max-w-2xl items-center justify-between">
        <nav
          aria-label="Main"
          className="flex gap-6 text-sm text-muted-foreground underline-offset-[6px] [&_a]:py-2 [&_a]:outline-offset-4 [&_a:hover]:text-foreground [&_a[aria-current]]:text-foreground [&_a[aria-current]]:underline"
        >
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
            Home
          </Link>
          <Link
            href="/work"
            aria-current={pathname === "/work" ? "page" : undefined}
          >
            Work
          </Link>
          {blogUrl && <a href={blogUrl}>Writing</a>}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
