import Link from "next/link";

import { ResumePrintButton } from "@/components/resume-print-button";
import { ToolList } from "@/components/section";
import { certifications, education, experience, siteConfig, toolGroups, withBasePath } from "@/lib/site-data";

export const metadata = {
  title: "Resume",
  description: "Resume and credentials for Atharva Gham."
};

export default function ResumePage() {
  return (
    <main id="main-content" tabIndex="-1" className="resume">
      <header className="wrap page-head">
        <p className="page-label">Resume</p>
        <h1>{siteConfig.name}</h1>
        <p className="page-lead">{siteConfig.location} • Product, security, platform, and systems engineering • Private technical contact flow</p>

        <div className="actions">
          <a href={withBasePath("/resume/Atharva_Gham_Resume.txt")} download className="btn">
            Download text resume
          </a>
          <Link href="/contact/" className="more">
            Start conversation
          </Link>
          <ResumePrintButton />
        </div>
      </header>

      <div className="resume-sheet">
        <section className="resume-section">
          <h2>Profile</h2>
          <p>
            Product, systems, and security engineer with hands-on depth in native Swift apps,
            backend platforms, observability, security automation, low-level analysis, and
            safety-sensitive workflows. Strongest where architecture, interaction design,
            validation, debugging, and post-release hardening must stay connected.
          </p>
        </section>

        <section className="resume-section">
          <h2>Experience</h2>
          {experience.map((item) => (
            <article key={item.role} className="resume-entry">
              <div className="resume-entry-head">
                <h3>
                  {item.role} • {item.company}
                </h3>
                <p>{item.period}</p>
              </div>
              <p>{item.location}</p>
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section resume-grid">
          <div>
            <h2>Education</h2>
            {education.map((item) => (
              <article key={item.degree} className="resume-entry">
                <div className="resume-entry-head">
                  <h3>{item.degree}</h3>
                  <p>{item.period}</p>
                </div>
                <p>{item.school}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>

          <div>
            <h2>Certifications</h2>
            {certifications.map((item) => (
              <article key={item.name} className="resume-entry">
                <h3>{item.name}</h3>
                <p>{item.issuer}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>Technical Skills</h2>
          <ToolList groups={toolGroups} showCount />
        </section>
      </div>
    </main>
  );
}
