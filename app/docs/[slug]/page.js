import Link from "next/link";
import { notFound } from "next/navigation";
import DocsArticle from "@/components/DocsArticle";
import DocsPager from "@/components/DocsPager";
import DocsSidebar from "@/components/DocsSidebar";
import { Icon } from "@/components/Icons";
import {
  DOCS,
  getAdjacentDocs,
  getCategory,
  getDoc,
} from "@/lib/docs";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getDoc(slug);

  if (!doc) {
    return {
      title: "Guide not found",
    };
  }

  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: `/docs/${doc.slug}`,
    },
    openGraph: {
      type: "article",
      title: doc.title,
      description: doc.description,
      url: `/docs/${doc.slug}`,
    },
  };
}

export default async function DocPage({ params }) {
  const { slug } = await params;
  const doc = getDoc(slug);

  if (!doc) {
    notFound();
  }

  const category = getCategory(doc.category);
  const { previous, next } = getAdjacentDocs(doc.slug);

  return (
    <div className="container docs-layout">
      <DocsSidebar activeSlug={doc.slug} />

      <div className="docs-main">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/docs">Documentation</Link>
          <Icon name="chevronRight" size={14} />
          <span>{category?.title || "Guide"}</span>
        </nav>

        <DocsArticle doc={doc} />

        <div className="docs-help-card">
          <span className="docs-help-card__icon">
            <Icon name="github" size={22} />
          </span>
          <div>
            <h2>Found something out of date?</h2>
            <p>
              The guide is based on source version {SITE.sourceVersion}. Open an
              issue or compare the behaviour in the repository.
            </p>
          </div>
          <a
            className="btn btn--secondary btn--sm"
            href={`${SITE.repo}/issues`}
            rel="noreferrer noopener"
            target="_blank"
          >
            Open an issue
            <Icon name="external" size={16} />
          </a>
        </div>

        <DocsPager next={next} previous={previous} />
      </div>
    </div>
  );
}
