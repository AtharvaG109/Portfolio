import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { StructuredData } from "@/components/structured-data";
import { getSortedContent } from "@/lib/content";
import { buildAbsoluteUrl, createBreadcrumbSchema, formatPublishedDate } from "@/lib/site-data";

export const metadata = {
  title: "Writing",
  description: "Technical writing on systems, AI security, debugging, and engineering operations.",
  alternates: {
    canonical: "/blog/"
  }
};

const blogIndexSchema = [
  createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Writing", path: "/blog/" }
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Atharva Gham Writing",
    url: buildAbsoluteUrl("/blog/"),
    description: "Technical writing on systems, AI security, debugging, and engineering operations."
  }
];

export default function BlogIndexPage() {
  const sortedPosts = getSortedContent("blog");

  return (
    <main id="main-content" tabIndex="-1">
      <StructuredData data={blogIndexSchema} />
      <PageHero
        title="Notes on systems, AI security, and engineering judgment."
        copy="This is where project work turns into explanation: what changed, what broke, what the evidence said, and what decision followed from that."
      />

      <ul className="wrap posts">
        {sortedPosts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}/`}>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <p>
                {post.category}, {post.readTime},{" "}
                <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
