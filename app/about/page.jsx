import Image from "next/image";

import { PageHero } from "@/components/page-hero";
import { PointGrid, Section, ToolList } from "@/components/section";
import { StructuredData } from "@/components/structured-data";
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  siteConfig,
  toolGroups,
  withBasePath
} from "@/lib/site-data";

const aboutDescription =
  "About Atharva Gham, a software security engineer working across offensive testing, detection engineering, AI security, and secure system design, backed by deep software engineering.";

export const metadata = {
  title: "About",
  description: aboutDescription,
  alternates: {
    canonical: "/about/"
  }
};

const aboutSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `About ${siteConfig.name}`,
    url: buildAbsoluteUrl("/about/"),
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      givenName: "Atharva",
      familyName: "Gham",
      url: buildAbsoluteUrl("/about/"),
      image: buildAbsoluteUrl("/social-preview.svg"),
      jobTitle: "Software Security Engineer",
      description: aboutDescription,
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
      sameAs: siteConfig.sameAs
    }
  }
];

const profileVisuals = [
  {
    title: "UMD campus before a storm - College Park, MD",
    src: "/media/about-umd-campus-building.jpg",
    alt: "Brick University of Maryland campus building with a white cupola under dark storm clouds.",
    note: "Graduate work in Cybersecurity Engineering made security feel like an engineering discipline, not a checklist."
  },
  {
    title: "McKeldin Mall at dusk",
    src: "/media/about-umd-mall-local.jpg",
    alt: "Wide view across McKeldin Mall at the University of Maryland under a blue evening sky.",
    note: "The place where secure systems, assumptions, evidence, and operational design became part of the same conversation."
  }
];

const aboutStrengths = [
  {
    title: "Backend and Platform Systems",
    body:
      "APIs, workers, queues, and service boundaries designed with failure modes in mind. I think about rollout, fallback, and support paths while the design is still being shaped."
  },
  {
    title: "Observability-Led Debugging",
    body:
      "I reach for traces, logs, metrics, and packet captures before forming a theory. Evidence first, then a fix."
  },
  {
    title: "Security That Ships",
    body:
      "CI checks, policy gates, IAM hygiene, and detection logic that engineering teams can actually maintain. Not security theater."
  },
  {
    title: "Low-Level Curiosity",
    body:
      "Comfortable enough with Linux, networking, and memory to keep digging when the bug lives below the application layer."
  }
];

const workingPrinciples = [
  {
    title: "Operate What You Build",
    body:
      "I try to leave systems easier to operate than I found them. That means useful logs, clear runbooks, and defaults that make the safe path the obvious one.",
    signal: "The work is not done if the next engineer cannot reason about it."
  },
  {
    title: "Be Precise Under Ambiguity",
    body:
      "In incidents, security reviews, and technical handoffs, I would rather be precise about what we know and what we do not than oversell a guess.",
    signal: "Good context saves more time than confident wrong answers."
  },
  {
    title: "Use Evidence First",
    body:
      "When behavior is unclear, I reach for traces, logs, packets, source, and tests instead of debating from memory.",
    signal: "It keeps fixes defensible."
  }
];

const aboutDepthCards = [
  {
    title: "Architecture to Operations",
    body:
      "I think about deployability, fallback behavior, telemetry, and support paths while the design is still being shaped.",
    signal: "The result is less cleanup after launch."
  },
  {
    title: "Security as Engineering Quality",
    body:
      "Threat models, defaults, and guardrails work best when they are built into the flow of delivery.",
    signal: "That makes risk easier to find, explain, and reduce."
  },
  {
    title: "Communication That Lowers Friction",
    body:
      "I write notes and summaries so another engineer can understand the decision, reproduce the issue, or continue the work.",
    signal: "Good context saves time when the work gets complicated."
  }
];

const interestNotes = [
  {
    title: "Systems and Linux",
    body: "Processes, networking, memory, and the OS behavior behind service failures."
  },
  {
    title: "Security Research",
    body:
      "Exploit mechanics, incident writeups, detection ideas, and defensive patterns that survive real constraints."
  },
  {
    title: "AI Security",
    body:
      "How tool-using agents fail, where trust boundaries move, and how to make automation auditable."
  },
  {
    title: "Distributed Systems",
    body:
      "Queues, concurrency, resilience, and observability in services that cannot rely on a single happy path."
  }
];

const howIThink = [
  "Start from observable behavior, not assumptions.",
  "Prefer systems that are testable, debuggable, and explainable after launch.",
  "Treat security as an engineering property, not a separate checklist.",
  "Use traces, logs, packets, tests, threat models, and failure cases as proof."
];

const aims = [
  "Backend and platform systems where latency, queues, rollouts, telemetry, and failure behavior have to be understood together.",
  "Security automation that turns risk into guardrails, detection logic, audit trails, and clear remediation paths.",
  "Runtime-heavy debugging work where traces, logs, packets, tests, and failure cases explain what is actually happening."
];

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={aboutSchema} />
      <PageHero
        title="I make software harder to attack, and easier to defend when something gets through."
        copy="My best work sits close to runtime behavior: finding flaws, catching them in production, and building security controls that hold up under real traffic and real adversaries."
        actions={[
          { label: "View experience", href: "/experience/", variant: "primary" },
          { label: "Get in touch", href: "/contact/", variant: "secondary" }
        ]}
      />

      <section className="wrap split">
        <div className="flow">
          <h2>The work usually starts where the first explanation is not enough.</h2>
          <p>
            I am drawn to systems where the easy answer is usually incomplete: a slow service, a
            noisy alert stream, a fragile release, an unsafe automation path, or a binary that
            behaves differently than expected.
          </p>
          <p>
            That is why my work keeps crossing backend engineering, observability, security
            automation, low-level debugging, and AI security. I like building things, but I also
            like proving how they behave.
          </p>
        </div>
        <div className="flow">
          <h2>Evidence first, then the fix.</h2>
          <ul>
            {howIThink.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section
        title="The place that made security feel like engineering."
        copy="My graduate work at UMD in Cybersecurity Engineering made security feel less like a checklist and more like an engineering discipline: understand the system, test assumptions, look at the evidence, and leave the design easier to operate."
      >
        <div className="photos">
          {profileVisuals.map((item) => (
            <figure key={item.src}>
              <Image
                src={withBasePath(item.src)}
                alt={item.alt}
                width={1800}
                height={1350}
                sizes="(max-width: 760px) 100vw, 50vw"
              />
              <figcaption>
                <strong>{item.title}</strong>
                {item.note}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="page-note">
          That approach shows up directly in how I build now: clearer threat models, better
          observability, safer defaults, and fewer assumptions left untested.
        </p>
      </Section>

      <Section title="I like the parts of engineering where small decisions show up later.">
        <div className="split">
          <div className="flow">
            <p>
              They show up in latency, failures, alerts, and security posture. I would rather get
              close enough to a system to explain what is happening than patch a symptom and move
              on.
            </p>
            <p>
              Security fits that same instinct. The best controls do not live in a separate doc
              nobody trusts. They reduce uncertainty for the engineers who actually ship the
              product.
            </p>
            <p>
              I build with security in mind from the start, not as cleanup after the main design has
              already hardened.
            </p>
          </div>
          <div className="flow">
            <h3>Where that pattern shows up</h3>
            <ul>
              {aims.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        title="The technical habits behind the projects."
        copy="The useful part is connecting implementation details with runtime behavior, support paths, and security tradeoffs."
      >
        <PointGrid items={aboutStrengths} />
      </Section>

      <Section
        title="Leave the system easier to operate than I found it."
        copy="Useful logs, clear runbooks, and safe defaults matter because the hard part often starts after the first successful deploy."
      >
        <PointGrid items={workingPrinciples} columns={3} />
      </Section>

      <Section
        title="How I keep broad work from becoming vague."
        copy="I try to connect each layer to something visible: a metric, a failure mode, a security boundary, a deployment risk, or a clear handoff."
      >
        <PointGrid items={aboutDepthCards} columns={3} />
      </Section>

      <Section title="The areas I keep studying because they make me better on real projects.">
        <PointGrid items={interestNotes} />
      </Section>

      <Section title="The tools I keep reaching for.">
        <ToolList groups={toolGroups} />
      </Section>
    </main>
  );
}
