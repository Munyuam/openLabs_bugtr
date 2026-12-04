import { Icon } from "./Icons";

const ICONS = {
  note: "info",
  tip: "spark",
  warning: "warning",
  success: "checkCircle",
};

export default function Callout({ type = "note", title, children }) {
  return (
    <aside className={`callout callout--${type}`}>
      <span className="callout__icon">
        <Icon name={ICONS[type] || ICONS.note} size={20} />
      </span>
      <div className="callout__body">
        {title ? <p className="callout__title">{title}</p> : null}
        <div className="callout__content">{children}</div>
      </div>
    </aside>
  );
}
