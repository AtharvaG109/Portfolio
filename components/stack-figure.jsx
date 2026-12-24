// Decorative drawing only: every label is repeated as text beside it.
export function StackFigure({ nodes, activeIndex = -1, ref }) {
  return (
    <div className="stack-figure" style={{ "--count": nodes.length }} ref={ref} aria-hidden="true">
      <div className="stack-3d">
        {nodes.map((node, index) => (
          <div
            key={node.id}
            className="stack-plane"
            style={{ "--i": index }}
            data-active={index === activeIndex ? "true" : undefined}
          >
            <span className="stack-side-a" />
            <span className="stack-side-b" />
            <span className="stack-face">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
