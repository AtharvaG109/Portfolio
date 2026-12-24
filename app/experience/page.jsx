import { PageHero } from "@/components/page-hero";
import { PointGrid, Section, ToolList } from "@/components/section";
import {
  certifications,
  deliveryPatterns,
  education,
  experience,
  roleFitCards,
  stats,
  toolGroups
} from "@/lib/site-data";

export const metadata = {
  title: "Experience",
  description: "Experience, credentials, and technical range for Atharva Gham.",
  alternates: {
    canonical: "/experience/"
  }
};

export default function ExperiencePage() {
  return (
    <main id="main-content" tabIndex="-1">
      <PageHero
        title="Roles, outcomes, and credentials."
        copy="Career history with emphasis on production ownership, observability, security execution, and the kind of work that holds up after launch."
        actions={[
          { label: "Open resume", href: "/resume/", variant: "primary" },
          { label: "Get in touch", href: "/contact/", variant: "secondary" }
        ]}
      />

      <Section
        title="Where performance, observability, and security converge."
        copy="Most effective where the stack is wide, the debugging trail is messy, and someone needs to keep quality and delivery moving together."
      >
        <div className="roles">
          {experience.map((item) => (
            <article key={item.role}>
              <div>
                <h2>{item.company}</h2>
                <p>{item.period}</p>
                <p>{item.location}</p>
              </div>
              <div className="flow">
                <h3>{item.role}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <p>{item.tags.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Graduate study and security training that strengthen the engineering work.">
        <dl className="rows">
          {education.map((item) => (
            <div key={item.degree}>
              <dt>{item.degree}</dt>
              <dd>
                {item.school}, {item.period}. {item.details}
              </dd>
            </div>
          ))}
          {certifications.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>
                {item.issuer}. {item.details}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="wrap block" aria-label="Key portfolio metrics">
        <dl className="creds" data-columns="4">
          {stats.map((item) => (
            <div key={item.label}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section
        title="How I run work from design to post-release learning."
        copy="I focus on habits that keep systems easier to ship, observe, and repair instead of treating production as someone else’s phase."
      >
        <PointGrid items={deliveryPatterns} columns={3} />
      </Section>

      <Section
        title="Where the work has strong evidence."
        copy="These are the areas where the portfolio has the clearest proof: backend ownership, security automation, AI security, and low-level debugging."
      >
        <PointGrid items={roleFitCards} />
      </Section>

      <Section title="Toolsets that keep showing up across systems, reliability, and security work.">
        <ToolList groups={toolGroups} />
      </Section>
    </main>
  );
}
