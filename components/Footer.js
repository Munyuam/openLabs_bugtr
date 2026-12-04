import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site";
import Logo from "./Logo";

function FooterColumn({ title, links =[] }) {
  return (
    <div className="footer__column">
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a href={link.href} rel="noreferrer noopener" target="_blank">
                {link.label}
              </a>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo theme="light" />
          <p>
            A simple budgeting app for tracking income, planning monthly
            budgets, and building savings goals.
          </p>
        </div>

        <div className="footer__links">
          <FooterColumn links={FOOTER_LINKS.product} title="Product" />
          <FooterColumn links={FOOTER_LINKS.docs} title="Documentation" />
          <FooterColumn links={FOOTER_LINKS.project} title="Project" />
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {SITE.company}. Budgtr amounts are shown
          in MWK.
        </p>
      </div>
    </footer>
  );
}
