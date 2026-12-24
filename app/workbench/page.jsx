import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { StructuredData } from "@/components/structured-data";
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  practiceFoundations,
  practiceTracks,
  studyThemes
} from "@/lib/site-data";

export const metadata = {
  title: "Workbench",
  description:
    "Research notes, reverse-engineering study, security workflows, and applied systems practice distilled into portfolio-ready takeaways.",
  alternates: {
    canonical: "/workbench/"
  }
};

const workbenchSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Workbench", path: "/workbench/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Atharva Gham Workbench",
    url: buildAbsoluteUrl("/workbench/"),
    description:
      "Research notes, reverse-engineering study, security workflows, and applied systems practice distilled into portfolio-ready takeaways."
  }
];

export default function WorkbenchPage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={workbenchSchema} />
      <PageHero
        title="Research, reverse engineering, and the practice behind the shipped work."
        copy="This section shows how I keep sharpening the fundamentals behind the portfolio work: binaries, operating-system behavior, exploit mechanics, cloud security, and the debugging habits that feed back into real systems."
      />

      <section className="wrap roles" aria-label="Practice tracks">
        {practiceTracks.map((track) => (
          <article key={track.title}>
            <div>
              <h2>{track.title}</h2>
              <p>{track.category}</p>
            </div>
            <div className="flow">
              <p>{track.summary}</p>
              <h3>Where it showed up</h3>
              <ul>
                {track.usedIn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>What I worked through</h3>
              <ul>
                {track.actions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{track.tools.join(", ")}</p>
            </div>
          </article>
        ))}
      </section>

      <Section title="What the study actually changed in how I think.">
        <div className="points" data-columns="2">
          {studyThemes.map((theme) => (
            <article key={theme.title} className="flow">
              <h3>{theme.title}</h3>
              <p>{theme.summary}</p>
              <ul>
                {theme.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="How this work changes the way I build, debug, and secure systems.">
        <ul className="flow">
          {practiceFoundations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
