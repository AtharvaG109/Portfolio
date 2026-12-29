import { PageHero } from "@/components/page-hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { StructuredData } from "@/components/structured-data";
import {
  buildAbsoluteUrl,
  createBreadcrumbSchema,
  projects
} from "@/lib/site-data";

export const metadata = {
  title: "Projects",
  description: "Interactive project browsing and case studies for Atharva Gham.",
  alternates: {
    canonical: "/projects/"
  }
};

const projectIndexSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Atharva Gham Projects",
    url: buildAbsoluteUrl("/projects/"),
    description: "Interactive project browsing and case studies for Atharva Gham."
  }
];

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={projectIndexSchema} />
      <PageHero
        title="Projects."
        copy="Security, systems and research work. Every case study covers the problem, the approach and the proof."
      />
      <ProjectShowcase projects={projects} />
    </main>
  );
}
