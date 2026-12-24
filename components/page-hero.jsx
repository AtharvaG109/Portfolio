import Link from "next/link";

export function PageHero({ title, copy, actions = [] }) {
  return (
    <header className="wrap page-head">
      <h1>{title}</h1>
      {copy ? <p className="page-lead">{copy}</p> : null}
      {actions.length ? (
        <div className="actions">
          {actions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={action.variant === "primary" ? "btn" : "more"}
            >
              {action.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
