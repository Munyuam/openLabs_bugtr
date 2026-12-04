import ButtonLink from "./ButtonLink";

export default function PageHero({
  eyebrow,
  title,
  lead,
  children,
  primary,
  secondary,
  compact = false,
}) {
  return (
    <section className={`page-hero ${compact ? "page-hero--compact" : ""}`}>
      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {lead ? <p className="page-hero__lead">{lead}</p> : null}
          {primary || secondary ? (
            <div className="button-row">
              {primary ? (
                <ButtonLink
                  href={primary.href}
                  icon={primary.icon}
                  size="lg"
                  variant={primary.variant || "primary"}
                  external={primary.external}
                >
                  {primary.label}
                </ButtonLink>
              ) : null}
              {secondary ? (
                <ButtonLink
                  href={secondary.href}
                  icon={secondary.icon}
                  size="lg"
                  variant={secondary.variant || "secondary"}
                  external={secondary.external}
                >
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
        {children ? <div className="page-hero__aside">{children}</div> : null}
      </div>
    </section>
  );
}
