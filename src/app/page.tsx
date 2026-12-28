import { readAbout } from "@/lib/about";
import { Header } from "./components/header";
import styles from "./page.module.css";

export default async function HomePage() {
  const { name, portrait, html } = await readAbout();

  return (
    <main
      id="main-content"
      className="container px-4 pb-10 pt-8 md:px-16 md:py-10"
    >
      <div className="mx-auto max-w-2xl animate-fade-in">
        <Header name={name} portrait={portrait} />
        <article
          className={styles.bio}
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Local Markdown with raw HTML disabled in readAbout.
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <footer className="mt-10 flex flex-col gap-x-6 gap-y-1 border-t pt-4 font-mono text-xs text-foreground/70 dark:text-muted-foreground/80 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <p className="shrink-0">© 2026 {name}</p>
          <p className="text-balance underline-offset-2 sm:text-right [&_a]:underline [&_a:hover]:text-foreground">
            <a href="https://etcd.io/">etcd®</a> is a registered trademark of{" "}
            <a href="https://www.linuxfoundation.org/">The Linux Foundation</a>.
          </p>
        </footer>
      </div>
    </main>
  );
}
