export function Section({ title, copy, children }) {
  return (
    <section className="wrap block">
      <div className="block-head">
        <h2 className="title">{title}</h2>
        {copy ? <p className="block-copy">{copy}</p> : null}
      </div>
      {children}
    </section>
  );
}

// Titled points separated by rules. Items use { title, body, signal? }.
export function PointGrid({ items, columns = 2 }) {
  return (
    <div className="points" data-columns={columns}>
      {items.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.signal ? <p>{item.signal}</p> : null}
        </article>
      ))}
    </div>
  );
}

export function ToolList({ groups, showCount = false }) {
  return (
    <dl className="rows">
      {groups.map((group) => (
        <div key={group.title}>
          <dt>
            {group.title}
            {showCount ? <span>{group.items.length} tools</span> : null}
          </dt>
          <dd>{group.items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
