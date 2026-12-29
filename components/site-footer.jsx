import Link from "next/link";

import { siteConfig, withBasePath } from "@/lib/site-data";

const columns = [
  {
    title: "Work",
    links: [
      { label: "Products", href: "/products/" },
      { label: "Projects", href: "/projects/" },
      { label: "Labs", href: "/labs/" },
      { label: "Workbench", href: "/workbench/" },
      { label: "Writing", href: "/blog/" }
    ]
  },
  {
    title: "Background",
    links: [
      { label: "About", href: "/about/" },
      { label: "Experience", href: "/experience/" },
      { label: "Resume", href: "/resume/" },
      { label: "Now", href: "/now/" }
    ]
  },
  {
    title: "Elsewhere",
    links: [
      { label: "Contact", href: "/contact/" },
      { label: "GitHub", href: siteConfig.github, external: true },
      { label: "LinkedIn", href: siteConfig.linkedin, external: true },
      { label: "RSS", href: withBasePath("/feed.xml"), file: true }
    ]
  }
];

function FooterLink({ link }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }

  return link.file ? <a href={link.href}>{link.label}</a> : <Link href={link.href}>{link.label}</Link>;
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <p>
          {siteConfig.shortName}. Software security engineer in {siteConfig.location}.
        </p>
        {columns.map((column) => (
          <div key={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
