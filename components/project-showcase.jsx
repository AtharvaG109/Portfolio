"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ProjectShot } from "@/components/project-shot";
import { ProjectTitle } from "@/components/project-title";
import { getSortedProjects, splitProjectTitle } from "@/lib/site-data";

const ALL = "All";

function getOptions(projects, key) {
  return [ALL, ...new Set(projects.flatMap((project) => project[key] ?? []))];
}

function getProjectSearchText(project) {
  return [
    project.title,
    project.summary,
    project.category,
    project.maturity,
    project.challenge,
    project.result,
    project.proofLine,
    ...(project.stack ?? []),
    ...(project.roleFits ?? []),
    ...(project.focusTags ?? []),
    ...(project.proofBadges ?? [])
  ]
    .join(" ")
    .toLowerCase();
}

function SelectFilter({ label, value, options, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function ProjectTile({ project }) {
  const { name, descriptor } = splitProjectTitle(project.title);
  const link = project.links?.[0];
  const shot = project.screenshots?.[0];

  const copy = (
    <>
      <ProjectTitle slug={project.slug} as="h2">
        {name}
      </ProjectTitle>
      {descriptor ? <p className="project-tile-kind">{descriptor}</p> : null}
      <p>{project.proofLine}</p>
      <div className="actions">
        <Link
          href={`/projects/${project.slug}/`}
          className="more"
          aria-label={`Read more about ${name}`}
        >
          Read more
        </Link>
        {link ? (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="more"
            aria-label={`${link.label}: ${name}`}
          >
            {link.href.includes("github.com") ? "View code" : link.label}
          </a>
        ) : null}
      </div>
    </>
  );

  if (!shot) {
    return <article className="tile project-tile">{copy}</article>;
  }

  return (
    <article className="tile tile-wide project-tile project-tile-shot">
      <div className="project-tile-copy">{copy}</div>
      <div className={`project-tile-picture project-tile-picture-${shot.shape}`}>
        <ProjectShot shot={shot} sizes="(max-width: 760px) 90vw, 640px" />
      </div>
    </article>
  );
}

// Picture tiles span both columns. When one would leave a hole beside the tile
// before it, trade places so the row stays full and tab order matches the page.
function fillRows(projects) {
  const rows = [];
  const queue = [...projects];
  let column = 0;

  while (queue.length) {
    const project = queue.shift();
    if (!project.screenshots) {
      rows.push(project);
      column = 1 - column;
    } else if (column === 0) {
      rows.push(project);
    } else {
      const next = queue.findIndex((item) => !item.screenshots);
      if (next === -1) {
        rows.splice(rows.length - 1, 0, project);
      } else {
        rows.push(...queue.splice(next, 1), project);
        column = 0;
      }
    }
  }

  return rows;
}

export function ProjectShowcase({ projects }) {
  const sortedProjects = useMemo(() => getSortedProjects(projects), [projects]);
  const tracks = useMemo(() => getOptions(sortedProjects, "track"), [sortedProjects]);
  const roles = useMemo(() => getOptions(sortedProjects, "roleFits"), [sortedProjects]);
  const focusTags = useMemo(() => getOptions(sortedProjects, "focusTags"), [sortedProjects]);

  const [track, setTrack] = useState(ALL);
  const [role, setRole] = useState(ALL);
  const [focus, setFocus] = useState(ALL);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleProjects = sortedProjects.filter(
    (project) =>
      (track === ALL || project.track === track) &&
      (role === ALL || project.roleFits.includes(role)) &&
      (focus === ALL || project.focusTags.includes(focus)) &&
      (!normalizedQuery || getProjectSearchText(project).includes(normalizedQuery))
  );
  const hasFilters = track !== ALL || role !== ALL || focus !== ALL || normalizedQuery !== "";

  function clearFilters() {
    setTrack(ALL);
    setRole(ALL);
    setFocus(ALL);
    setQuery("");
  }

  return (
    <div className="wrap">
      <div className="filters">
        <div className="pills" role="group" aria-label="Filter by area">
          {tracks.map((option) => (
            <button
              key={option}
              type="button"
              className="pill"
              aria-pressed={option === track}
              onClick={() => setTrack(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="filter-fields">
          <label className="field">
            <span>Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, tool or problem"
            />
          </label>
          <SelectFilter label="Technical area" value={role} options={roles} onChange={setRole} />
          <SelectFilter label="Stack or focus" value={focus} options={focusTags} onChange={setFocus} />
        </div>
        <div className="filter-status">
          <p aria-live="polite">
            {visibleProjects.length} of {sortedProjects.length} projects
          </p>
          {hasFilters ? (
            <button type="button" className="link-button" onClick={clearFilters}>
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {visibleProjects.length ? (
        <div className="tiles">
          {fillRows(visibleProjects).map((project) => (
            <ProjectTile key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="page-lead">No projects match. Try a different search or clear the filters.</p>
      )}
    </div>
  );
}
