"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { validateUserInput } from "@/lib/input-security";

export function SiteSearch({ entries }) {
  const [query, setQuery] = useState("");
  const [warning, setWarning] = useState("");
  const [activeType, setActiveType] = useState("All");
  const types = useMemo(() => ["All", ...new Set(entries.map((entry) => entry.type))], [entries]);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return entries
      .filter((entry) => activeType === "All" || entry.type === activeType)
      .map((entry) => {
        const haystack = `${entry.title} ${entry.summary} ${entry.tags.join(" ")}`.toLowerCase();
        const score = normalized
          ? normalized
              .split(/\s+/)
              .filter((term) => haystack.includes(term)).length
          : 1;

        return { ...entry, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  }, [activeType, entries, query]);

  return (
    <section className="wrap search">
      <div className="filters">
        <label className="field">
          <span>Search the portfolio</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const result = validateUserInput(event.target.value, {
                label: "Search query",
                maxLength: 120
              });

              if (!result.ok) {
                setWarning(result.message);
                return;
              }

              setWarning("");
              setQuery(result.value);
            }}
            placeholder="Try Rust, OpenTelemetry, AI security, packet analysis..."
            maxLength="120"
          />
        </label>
        {warning ? (
          <p className="form-status form-status-error" role="alert">
            {warning}
          </p>
        ) : null}
        <div className="pills" role="group" aria-label="Search result type">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className="pill"
              onClick={() => setActiveType(type)}
              aria-pressed={type === activeType}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <ul className="posts" aria-live="polite">
        {results.map((entry) => (
          <li key={entry.href}>
            <Link href={entry.href}>
              <h2>{entry.title}</h2>
              <p>{entry.summary}</p>
              <p>
                {entry.type}, {entry.tags.slice(0, 3).join(", ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {results.length ? null : <p className="page-lead">Nothing matches. Try another term.</p>}
    </section>
  );
}
