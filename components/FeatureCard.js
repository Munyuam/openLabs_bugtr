import Link from "next/link";
import { Icon } from "./Icons";

export default function FeatureCard({
  icon,
  title,
  description,
  status,
  href,
  id,
  accent = "teal",
}) {
  const inner = (
    <>
      <span className={`feature-card__icon feature-card__icon--${accent}`}>
        <Icon name={icon} size={24} />
      </span>
      <div className="feature-card__body">
        <div className="feature-card__heading">
          <h3>{title}</h3>
          {status ? <span className="status-dot">{status}</span> : null}
        </div>
        <p>{description}</p>
      </div>
      {href ? (
        <span className="feature-card__arrow" aria-hidden="true">
          <Icon name="arrowRight" size={18} />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link className="feature-card" href={href} id={id}>
        {inner}
      </Link>
    );
  }

  return (
    <article className="feature-card" id={id}>
      {inner}
    </article>
  );
}
