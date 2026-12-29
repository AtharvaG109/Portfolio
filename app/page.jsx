import Link from "next/link";

import { ExplodedStack } from "@/components/exploded-stack";
import { ProductIcon } from "@/components/product-icon";
import { ProjectArt } from "@/components/project-art";
import { ProjectTitle } from "@/components/project-title";
import { StructuredData } from "@/components/structured-data";
import { getSortedContent } from "@/lib/content";
import { products } from "@/lib/products";
import {
  buildAbsoluteUrl,
  credentials,
  getProjectBySlug,
  hero,
  homeMoreWork,
  homeSceneSlug,
  homeWork,
  siteConfig
} from "@/lib/site-data";

const sceneProject = getProjectBySlug(homeSceneSlug);
const latestPost = getSortedContent("blog")[0] ?? null;
const homeCredentials = credentials.filter((item) => item.kind !== "Open source");

const homepageSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: [`${siteConfig.name} Portfolio`, "Portfolio Page"],
    url: buildAbsoluteUrl("/")
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    givenName: "Atharva",
    familyName: "Gham",
    url: buildAbsoluteUrl("/"),
    image: buildAbsoluteUrl("/og.png"),
    jobTitle: "Software Security Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Francisco",
      addressRegion: "California",
      addressCountry: "US"
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Maryland, College Park"
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Vishwakarma University, Pune"
      }
    ],
    knowsAbout: [
      "Software security",
      "Offensive security",
      "Application security",
      "Detection engineering",
      "AI security",
      "Secure CI/CD",
      "Reverse engineering",
      "Incident response"
    ],
    sameAs: siteConfig.sameAs
  }
];

export default function HomePage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={homepageSchema} />

      <section className="wrap intro">
        <h1>{hero.headline}</h1>
        <p className="intro-lead">{hero.summary}</p>
        <p className="intro-proof">{hero.proof}</p>
        <div className="actions">
          <Link href="/projects/" className="btn">
            See the work
          </Link>
          <Link href="/resume/" className="more">
            View resume
          </Link>
        </div>
      </section>

      <ExplodedStack
        title="See inside an AI red-team run."
        systemMap={sceneProject.systemMap}
        href={`/projects/${sceneProject.slug}/`}
        linkLabel={`Read about ${sceneProject.title}`}
      />

      <section className="wrap block" aria-labelledby="products-title">
        <h2 id="products-title" className="title">
          Apps I&apos;ve built.
        </h2>
        <div className="tiles product-row">
          {products.map((product) => (
            <article key={product.slug} className="tile product-card">
              <ProductIcon product={product} size={96} />
              <h3>{product.name}</h3>
              <p>{product.line}</p>
              <p className="product-when">{product.availability}</p>
              <Link
                href={`/products/${product.slug}/`}
                className="more"
                aria-label={`Learn more about ${product.name}`}
              >
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap block" aria-labelledby="work-title">
        <h2 id="work-title" className="title">
          Selected work.
        </h2>
        <div className="tiles">
          {homeWork.map((item, index) => {
            const codeLink = getProjectBySlug(item.slug).links?.[0]?.href;

            return (
              <article key={item.slug} className={`tile ${index === 0 ? "tile-wide" : ""}`}>
                <div className="tile-copy">
                  <ProjectTitle slug={item.slug}>{item.name}</ProjectTitle>
                  <p>{item.line}</p>
                  <div className="actions">
                    <Link
                      href={`/projects/${item.slug}/`}
                      className="more"
                      aria-label={`Read more about ${item.name}`}
                    >
                      Read more
                    </Link>
                    {codeLink ? (
                      <a
                        href={codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="more"
                        aria-label={`View ${item.name} code on GitHub`}
                      >
                        View code
                      </a>
                    ) : null}
                  </div>
                </div>
                <ProjectArt slug={item.slug} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="wrap block" aria-labelledby="more-title">
        <h2 id="more-title" className="title">
          More to explore.
        </h2>
        <ul className="plain-list">
          {homeMoreWork.map((item) => (
            <li key={item.slug}>
              <Link href={`/projects/${item.slug}/`}>
                <strong>{item.name}</strong>
                <span>{item.line}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="list-end">
          <Link href="/projects/" className="more">
            All projects
          </Link>
        </p>
      </section>

      <section className="wrap block" aria-label="Credentials">
        <dl className="creds">
          {homeCredentials.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>
                {item.detail}
                {item.href ? (
                  <>
                    <br />
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="more">
                      Read the paper
                    </a>
                  </>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {latestPost ? (
        <section className="wrap block" aria-label="Latest writing">
          <div className="note-tile">
            <h2>{latestPost.title}</h2>
            <p>{latestPost.excerpt}</p>
            <Link href={`/blog/${latestPost.slug}/`} className="more">
              Read the note
            </Link>
          </div>
        </section>
      ) : null}

      <section className="wrap closing" id="contact">
        <h2 className="title">Have something that needs securing?</h2>
        <Link href="/contact/" className="btn">
          Get in touch
        </Link>
      </section>
    </main>
  );
}
