import Callout from "./Callout";
import CodeBlock from "./CodeBlock";

function TextSection({ section }) {
  return (
    <section className="prose-section">
      {section.title ? <h2>{section.title}</h2> : null}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.bullets?.length ? (
        <ul className="prose-list">
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function StepsSection({ section }) {
  return (
    <section className="prose-section">
      {section.title ? <h2>{section.title}</h2> : null}
      <ol className="prose-steps">
        {section.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function TableSection({ section }) {
  return (
    <section className="prose-section">
      {section.title ? <h2>{section.title}</h2> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {section.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Section({ section }) {
  if (section.type === "lead") {
    return <p className="prose-lead">{section.body}</p>;
  }

  if (section.type === "text") {
    return <TextSection section={section} />;
  }

  if (section.type === "steps") {
    return <StepsSection section={section} />;
  }

  if (section.type === "table") {
    return <TableSection section={section} />;
  }

  if (section.type === "callout") {
    return (
      <div className="prose-callout">
        <Callout title={section.title} type={section.tone}>
          {section.body}
        </Callout>
      </div>
    );
  }

  if (section.type === "code") {
    return (
      <div className="prose-code">
        <CodeBlock label={section.label}>{section.code}</CodeBlock>
      </div>
    );
  }

  return null;
}

export default function DocsArticle({ doc }) {
  return (
    <article className="docs-article">
      <header className="docs-article__header">
        <p className="eyebrow">{doc.readingTime}</p>
        <h1>{doc.title}</h1>
        <p className="docs-article__lead">{doc.description}</p>
      </header>

      <div className="docs-article__body">
        {doc.sections.map((section, index) => (
          <Section key={`${doc.slug}-${section.type}-${index}`} section={section} />
        ))}
      </div>
    </article>
  );
}
