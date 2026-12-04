import Link from "next/link";
import DocsSearch from "@/components/DocsSearch";
import { Icon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import {
  DOC_CATEGORIES,
  DOCS_INDEX,
  getDocsByCategory,
} from "@/lib/docs";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Documentation",
  description:
    "Setup guides, feature documentation, security notes, and honest status pages for Budgtr by OpenLabs.",
  alternates: {
    canonical: "/docs",
  },
};

export default function DocsIndexPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Documentation"
        lead="Setup steps, feature guides, and the limitations worth knowing before you put real numbers into Budgtr."
        title="Everything Budgtr does, in plain language."
      >
        <div className="docs-hero-card">
          <span className="docs-hero-card__icon">
            <Icon name="book" size={26} />
          </span>
          <p className="eyebrow">Start here</p>
          <h2>New to the project?</h2>
          <p>
            Read the setup guide first, then create an account and add your first
            transaction.
          </p>
          <Link className="text-link" href="/docs/getting-started">
            Open Getting started
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <DocsSearch categories={DOC_CATEGORIES} docs={DOCS_INDEX} />

          <div className="docs-categories">
            {DOC_CATEGORIES.map((category) => {
              const docs = getDocsByCategory(category.id);

              return (
                <section className="docs-category" key={category.id}>
                  <div className="docs-category__head">
                    <span>{String(docs.length).padStart(2, "0")}</span>
                    <div>
                      <h2>{category.title}</h2>
                      <p>{category.description}</p>
                    </div>
                  </div>

                  <ul className="docs-category__list">
                    {docs.map((doc) => (
                      <li key={doc.slug}>
                        <Link href={`/docs/${doc.slug}`}>
                          <span>
                            <strong>{doc.title}</strong>
                            <small>{doc.description}</small>
                          </span>
                          <Icon name="arrowRight" size={18} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="docs-source-note">
            <Icon name="info" size={20} />
            <p>
              These guides describe the current public source at version{" "}
              <strong>{SITE.sourceVersion}</strong>. Where the README and the
              source disagree, the source is treated as the truth.{" "}
              <a href={SITE.repo} rel="noreferrer noopener" target="_blank">
                Read the repository
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
