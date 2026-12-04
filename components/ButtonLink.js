import Link from "next/link";
import { Icon } from "./Icons";

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  external = false,
  className = "",
  ariaLabel,
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={size === "lg" ? 20 : 18} /> : null}
    </>
  );

  if (external) {
    return (
      <a
        aria-label={ariaLabel}
        className={classes}
        href={href}
        rel="noreferrer noopener"
        target="_blank"
      >
        {content}
      </a>
    );
  }

  return (
    <Link aria-label={ariaLabel} className={classes} href={href}>
      {content}
    </Link>
  );
}
