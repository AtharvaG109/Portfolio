import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectDemo } from "@/components/project-demo";
import { ProjectShot } from "@/components/project-shot";
import { ProjectTitle } from "@/components/project-title";
import { ProofTerminal } from "@/components/proof-terminal";
import { RichContent } from "@/components/rich-content";
import { StackFigure } from "@/components/stack-figure";
import { StageList } from "@/components/stage-list";
import { StructuredData } from "@/components/structured-data";
import { getContentBySlug } from "@/lib/content";
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  formatPublishedDate,
  getProjectBySlug,
  projects,
  siteConfig,
  splitProjectTitle
} from "@/lib/site-data";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found"
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}/`
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: buildAbsoluteUrl(`/projects/${project.slug}/`),
      type: "article",
      images: [buildAbsoluteUrl(`/projects/${project.slug}/opengraph-image`)]
    }
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const projectContent = getContentBySlug("projects", slug);

  if (!project) {
    notFound();
  }

  const projectSchema = [
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects/" },
      { name: project.title, path: `/projects/${project.slug}/` }
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.summary,
      author: {
        "@type": "Person",
        name: siteConfig.name,
        sameAs: siteConfig.sameAs
      },
      ...(project.updatedAt ? { dateModified: project.updatedAt } : {}),
      about: project.stack,
      image: buildAbsoluteUrl("/og.png"),
      url: buildAbsoluteUrl(`/projects/${project.slug}/`)
    }
  ];

  const { name, descriptor } = splitProjectTitle(project.title);
  const link = project.links?.[0];
  const facts = [
    { title: "Status", value: project.maturity },
    {
      title: project.updatedAt ? "Updated" : "Year",
      value: project.updatedAt ? formatPublishedDate(project.updatedAt) : project.year
    },
    { title: "Built with", value: project.stack.join(", ") }
  ];

  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={projectSchema} />

      <header className="wrap case-head">
        <Link href="/projects/" className="back">
          All projects
        </Link>
        <ProjectTitle slug={project.slug} as="h1">
          {name}
        </ProjectTitle>
        {descriptor ? <p className="case-kind">{descriptor}</p> : null}
        <p className="page-lead">{project.outcomeLine}</p>
        {link ? (
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn">
            {link.href.includes("github.com") ? "View code" : link.label}
          </a>
        ) : null}
      </header>

      {project.screenshots ? (
        <section className="wrap case-shots" aria-label="Screenshots">
          {project.screenshots.map((shot, index) => (
            <figure key={shot.src} className={`case-shot case-shot-${shot.shape}`}>
              <div>
                <ProjectShot
                  shot={shot}
                  sizes="(max-width: 760px) 90vw, 1100px"
                  priority={index === 0}
                />
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      {project.systemMap ? (
        <section className="wrap" aria-labelledby="stages-title">
          <div className="case-stages">
            <div>
              <h2 id="stages-title">{project.systemMap.title}</h2>
              <StageList systemMap={project.systemMap} />
            </div>
            <StackFigure nodes={project.systemMap.nodes} />
          </div>
        </section>
      ) : null}

      {project.metrics?.length ? (
        <section className="wrap block" aria-label="Key results">
          <dl className="creds">
            {project.metrics.map((metric) => (
              <div key={`${metric.value}-${metric.label}`}>
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <article className="prose block">
        <p className="prose-lead">{project.summary}</p>

        <h2>Challenge</h2>
        <p>{project.challenge}</p>

        <h2>Approach</h2>
        <ul>
          {project.approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>

        {project.architecture?.length ? (
          <>
            <h2>Architecture</h2>
            <ul>
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}

        <h2>Result</h2>
        <p>{project.result}</p>
        <p>{project.impact}</p>
        <ul>
          {project.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>

        <h2>Proof</h2>
        <p>{project.proofLine}</p>
        {project.evidenceVisual?.lines?.length ? (
          <ProofTerminal
            lines={project.evidenceVisual.lines}
            title={project.evidenceVisual.label ?? project.evidenceVisual.title}
            caption={project.evidenceVisual.caption}
          />
        ) : null}

        {project.tradeoffs?.length ? (
          <>
            <h2>Decisions and tradeoffs</h2>
            <ul>
              {project.tradeoffs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
      </article>

      <ProjectDemo slug={project.slug} />

      {projectContent ? (
        <section className="prose block" aria-labelledby="notes-title">
          <h2 id="notes-title" className="title">
            In depth.
          </h2>
          <RichContent blocks={projectContent.blocks} />
        </section>
      ) : null}

      <section className="prose block" aria-label="Project facts">
        <dl className="rows">
          {facts.map((fact) => (
            <div key={fact.title}>
              <dt>{fact.title}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="list-end">
          <Link href="/projects/" className="more">
            All projects
          </Link>
        </p>
      </section>
    </main>
  );
}
