export default function Figure({ children, caption, label }) {
  return (
    <figure className="figure">
      <div className="figure__visual">{children}</div>
      <figcaption>
        {label ? <span className="figure__label">{label}</span> : null}
        {caption}
      </figcaption>
    </figure>
  );
}
