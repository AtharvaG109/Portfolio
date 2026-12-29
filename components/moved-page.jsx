import Link from "next/link";

import { withBasePath } from "@/lib/site-data";

// The site is a static export, so an old address forwards with a refresh tag.
export function MovedPage({ name, href }) {
  return (
    <main id="main-content" tabIndex="-1" className="wrap intro">
      <meta httpEquiv="refresh" content={`0; url=${withBasePath(href)}`} />
      <h1>This page has moved.</h1>
      <div className="actions">
        <Link href={href} className="btn">
          Go to {name}
        </Link>
      </div>
    </main>
  );
}
