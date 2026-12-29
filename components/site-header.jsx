"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site-data";

const navItems = [
  { label: "Products", href: "/products/" },
  { label: "Work", href: "/projects/" },
  { label: "Labs", href: "/labs/" },
  { label: "Writing", href: "/blog/" },
  { label: "About", href: "/about/" },
  { label: "Resume", href: "/resume/" },
  { label: "Contact", href: "/contact/" }
];

function NavItems({ pathname }) {
  return navItems.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname?.startsWith(item.href.slice(0, -1)) ? "page" : undefined}
    >
      {item.label}
    </Link>
  ));
}

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef(null);
  const [isOverDark, setIsOverDark] = useState(false);

  useEffect(() => {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }, [pathname]);

  // The bar turns dark while a black section is behind it.
  useEffect(() => {
    setIsOverDark(false);
    const section = document.querySelector(".inside");

    if (!section) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsOverDark(entry.isIntersecting),
      { rootMargin: "-24px 0px -95% 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  function handleMenuKeyDown(event) {
    if (event.key === "Escape" && menuRef.current?.open) {
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    }
  }

  function openSearch(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }

    event.preventDefault();
    window.dispatchEvent(new CustomEvent("open-quick-search"));
  }

  return (
    <header className="nav" data-over-dark={isOverDark ? "true" : undefined}>
      <div className="wrap nav-inner">
        <Link href="/" className="nav-brand">
          {siteConfig.shortName}
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <NavItems pathname={pathname} />
        </nav>

        <div className="nav-tools">
          <Link href="/search/" className="icon-button" aria-label="Search" onClick={openSearch}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </Link>
          <ThemeToggle />

          <details className="nav-menu" ref={menuRef} onKeyDown={handleMenuKeyDown}>
            <summary className="icon-button" aria-label="Menu">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9h16M4 15h16" />
              </svg>
            </summary>
            <nav className="nav-panel" aria-label="Menu">
              <NavItems pathname={pathname} />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
