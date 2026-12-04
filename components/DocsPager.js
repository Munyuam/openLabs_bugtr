import Link from "next/link";
import { Icon } from "./Icons";

export default function DocsPager({ previous, next }) {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav aria-label="Documentation pages" className="docs-pager">
      {previous ? (
        <Link className="docs-pager__link docs-pager__link--previous" href={`/docs/${previous.slug}`}>
          <Icon name="arrowLeft" size={18} />
          <span>
            <small>Previous</small>
            {previous.title}
          </span>
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link className="docs-pager__link docs-pager__link--next" href={`/docs/${next.slug}`}>
          <span>
            <small>Next</small>
            {next.title}
          </span>
          <Icon name="arrowRight" size={18} />
        </Link>
      ) : null}
    </nav>
  );
}
