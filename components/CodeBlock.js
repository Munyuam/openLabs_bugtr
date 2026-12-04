export default function CodeBlock({ children, label = "Terminal" }) {
  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-block__label">{label}</span>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}
