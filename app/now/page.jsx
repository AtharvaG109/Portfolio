import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { StructuredData } from "@/components/structured-data";
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  formatPublishedDate,
  nowSnapshot,
  siteConfig
} from "@/lib/site-data";

const nowDescription =
  "What Atharva Gham is building, studying, and reading right now: a maintained snapshot of current focus across security and systems work.";

export const metadata = {
  title: "Now",
  description: nowDescription,
  alternates: {
    canonical: "/now/"
  }
};

const nowSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Now", path: "/now/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${siteConfig.name}: Now`,
    url: buildAbsoluteUrl("/now/"),
    description: nowDescription
  }
];

const columns = [
  { key: "building", title: "Building" },
  { key: "studying", title: "Studying" },
  { key: "reading", title: "Reading" }
];

export default function NowPage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={nowSchema} />
      <PageHero title="What I am focused on right now." copy={nowSnapshot.intro} />

      <section className="wrap" aria-label="Current focus">
        <div className="points" data-columns="3">
          {columns.map((column) => (
            <article key={column.key} className="flow">
              <h2>{column.title}</h2>
              <ul>
                {nowSnapshot[column.key].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="page-note">
          Last updated{" "}
          <time dateTime={nowSnapshot.updated}>{formatPublishedDate(nowSnapshot.updated)}</time>. Inspired by the{" "}
          <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">
            /now page
          </a>{" "}
          movement.
        </p>
      </section>

      <section className="wrap closing">
        <h2 className="title">This page changes as the work does.</h2>
        <p className="page-lead">
          Want the deeper version? The projects and writing carry the full evidence behind each line
          above.
        </p>
        <div className="actions">
          <Link href="/projects/" className="btn">
            Browse case studies
          </Link>
          <Link href="/about/" className="more">
            How I work
          </Link>
        </div>
      </section>
    </main>
  );
}
