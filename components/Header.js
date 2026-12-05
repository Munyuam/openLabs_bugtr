"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DOWNLOADS, NAV_LINKS, SITE } from "@/lib/site";
import ButtonLink from "./ButtonLink";
import { Icon } from "./Icons";
import Logo from "./Logo";

function isActive(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);

    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link aria-label={`${SITE.product} home`} className="site-header__brand" href="/">
          <Logo />
        </Link>

        <nav aria-label="Primary navigation" className="site-nav">
          {NAV_LINKS.map((link) => (
            <Link
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={isActive(pathname, link.href) ? "is-active" : undefined}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <ButtonLink href={DOWNLOADS.android.url} icon="download" size="sm" external>
            Download Budgtr
          </ButtonLink>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="site-header__menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      <div
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        id="mobile-navigation"
      >
        <nav aria-label="Mobile navigation" className="mobile-nav__inner">
          {NAV_LINKS.map((link) => (
            <Link
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={isActive(pathname, link.href) ? "is-active" : undefined}
              href={link.href}
              key={link.href}
            >
              <span>{link.label}</span>
              <Icon name="chevronRight" size={18} />
            </Link>
          ))}
          <ButtonLink href={DOWNLOADS.android.url} icon="download" size="lg" external>
            Download Budgtr
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
