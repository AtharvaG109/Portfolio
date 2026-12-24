import Link from "next/link";

const suggestions = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "Writing", href: "/blog/" },
  { label: "Now", href: "/now/" },
  { label: "Contact", href: "/contact/" }
];

export default function NotFound() {
  return (
    <main id="main-content" tabIndex="-1" className="wrap intro">
      <h1>This route failed scope validation.</h1>
      <p className="page-lead">
        The page you requested is not in scope. It may have moved, been retired, or never shipped.
        No harm done; let&apos;s route you back to something real.
      </p>
      <div className="actions">
        {suggestions.map((item, index) => (
          <Link key={item.href} href={item.href} className={index === 0 ? "btn" : "more"}>
            {item.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
