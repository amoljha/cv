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
      </div>
    </main>
  );
}
