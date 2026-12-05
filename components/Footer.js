import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site";
import Logo from "./Logo";

function FooterColumn({ title, links = [] }) {
  return (
    <div className="footer__column">
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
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
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {SITE.product}. Amounts are shown in MWK.</p>
      </div>
    </footer>
  );
}
