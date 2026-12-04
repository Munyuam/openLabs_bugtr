"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "./Icons";

export default function DocsSearch({ docs, categories }) {
  const [query, setQuery] = useState("");

  const categoryLabels = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category.id, category.title]),
      ),
    [categories],
  );

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return [];
    }

    const terms = normalized.split(/\s+/);

    return docs
      .filter((doc) => {
        const haystack = [
          doc.title,
          doc.description,
          doc.keywords,
          categoryLabels[doc.category],
        ]
          .join(" ")
          .toLowerCase();

        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 8);
  }, [categoryLabels, docs, query]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="docs-search">
      <form
        className="docs-search__form"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <label className="sr-only" htmlFor="docs-search-input">
          Search documentation
        </label>
        <Icon name="search" size={20} />
        <input
          autoComplete="off"
          id="docs-search-input"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search setup, budgets, security..."
          type="search"
          value={query}
        />
        {hasQuery ? (
          <button
            aria-label="Clear search"
            className="docs-search__clear"
            onClick={() => setQuery("")}
            type="button"
          >
            <Icon name="close" size={16} />
          </button>
        ) : null}
      </form>

      <div aria-live="polite" className="docs-search__results">
        {hasQuery ? (
          results.length > 0 ? (
            <>
              <p className="docs-search__count">
                {results.length} {results.length === 1 ? "guide" : "guides"} found
              </p>
              <ul>
                {results.map((doc) => (
                  <li key={doc.slug}>
                    <Link href={`/docs/${doc.slug}`}>
                      <span>
                        <small>{categoryLabels[doc.category]}</small>
                        <strong>{doc.title}</strong>
                        <em>{doc.description}</em>
                      </span>
                      <Icon name="arrowRight" size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="docs-search__empty">
              <p>No matching guide yet.</p>
              <span>
                Try a shorter term, or start from{" "}
                <Link href="/docs/getting-started">Getting started</Link>.
              </span>
            </div>
          )
        ) : (
          <p className="docs-search__hint">
            Search the setup guide, feature docs, and known limitations.
          </p>
        )}
      </div>
    </div>
  );
}
