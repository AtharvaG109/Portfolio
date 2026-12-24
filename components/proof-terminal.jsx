export function ProofTerminal({ lines, title = "evidence", caption }) {
  return (
    <figure className="code-block">
      <figcaption>{title}</figcaption>
      <pre>
        <code>{lines.join("\n")}</code>
      </pre>
      {caption ? <p>{caption}</p> : null}
    </figure>
  );
}
