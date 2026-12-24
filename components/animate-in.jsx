// Content is always visible. Entrance motion lives in CSS and only moves things.
export function AnimateIn({ children, className }) {
  return <div className={className}>{children}</div>;
}
