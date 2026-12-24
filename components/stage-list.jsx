export function StageList({ systemMap, activeIndex = -1 }) {
  return (
    <ol className="stages">
      {systemMap.nodes.map((node, index) => {
        const handoff = systemMap.edges.find((edge) => edge.from === node.id);

        return (
          <li key={node.id} data-active={index === activeIndex ? "true" : undefined}>
            <h3>{node.label}</h3>
            <div className="stage-detail">
              <p>
                {node.detail}
                {handoff ? ` Passes on ${handoff.label}.` : null}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
