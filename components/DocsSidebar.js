import Link from "next/link";
import { DOC_CATEGORIES, getDocsByCategory } from "@/lib/docs";
import { Icon } from "./Icons";

function NavGroups({ activeSlug }) {
  return (
    <>
      {DOC_CATEGORIES.map((category) => {
        const docs = getDocsByCategory(category.id);

        if (docs.length === 0) {
          return null;
        }

        return (
          <div className="docs-sidebar__group" key={category.id}>
            <p>{category.title}</p>
            <ul>
              {docs.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    aria-current={activeSlug === doc.slug ? "page" : undefined}
                    className={activeSlug === doc.slug ? "is-active" : undefined}
                    href={`/docs/${doc.slug}`}
                  >
                    {doc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

export default function DocsSidebar({ activeSlug }) {
  return (
    <>
      <details className="docs-mobile">
        <summary>
          <span>Browse all guides</span>
          <Icon name="chevronDown" size={18} />
        </summary>
        <div className="docs-mobile__body">
          <NavGroups activeSlug={activeSlug} />
        </div>
      </details>

      <aside className="docs-sidebar" aria-label="Documentation navigation">
        <Link
          className={`docs-sidebar__home ${!activeSlug ? "is-active" : ""}`}
          href="/docs"
        >
          Documentation home
        </Link>
        <NavGroups activeSlug={activeSlug} />
      </aside>
    </>
  );
}
