// Simple drawings of what each project does. Illustrations, not screenshots or data.
// Each flow is a cubic curve; packets sit at positions t along it.
const flows = [
  { points: [[0, 70], [260, 70], [330, 190], [560, 190]], packets: [0.2, 0.52] },
  { points: [[0, 130], [240, 130], [340, 196], [560, 196]], packets: [0.36] },
  { points: [[0, 250], [240, 250], [340, 208], [560, 208]], packets: [0.27] },
  { points: [[0, 310], [260, 310], [330, 214], [560, 214]], packets: [0.45] },
  { points: [[560, 194], [790, 194], [850, 80], [1120, 80]], packets: [0.5] },
  { points: [[560, 200], [790, 200], [850, 150], [1120, 150]], packets: [0.7] },
  { points: [[560, 210], [790, 210], [850, 330], [1120, 330]], packets: [0.42, 0.8] }
];

function pointOn(points, t) {
  const weights = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t ** 2 * (1 - t), t ** 3];
  return [0, 1].map((axis) =>
    Math.round(points.reduce((sum, point, index) => sum + point[axis] * weights[index], 0))
  );
}

function NetworkArt() {
  return (
    <svg className="tile-art" viewBox="0 0 1120 400" aria-hidden="true">
      <g fill="none" stroke="var(--art-3)" strokeWidth="2">
        {flows.map(({ points: [start, ...rest] }) => (
          <path key={start.join()} d={`M${start.join(" ")} C ${rest.flat().join(" ")}`} />
        ))}
      </g>
      <path
        d="M0 190 C 220 190 360 202 560 202 S 860 240 1120 240"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="5"
      />
      <g fill="var(--art-3)">
        {flows.flatMap(({ points, packets }) =>
          packets.map((t) => {
            const [x, y] = pointOn(points, t);
            return <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />;
          })
        )}
      </g>
      <rect x="472" y="114" width="176" height="176" rx="40" fill="var(--art-1)" />
      <rect x="472" y="114" width="176" height="176" rx="40" fill="none" stroke="var(--art-2)" strokeWidth="2" />
      <circle cx="560" cy="202" r="46" fill="none" stroke="var(--art-2)" strokeWidth="10" />
      <path d="M560 156 A46 46 0 0 1 606 202" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" />
      <circle cx="560" cy="202" r="9" fill="var(--accent)" />
    </svg>
  );
}

const before = [70, 118, 190, 262, 342, 418, 470];
const after = [70, 118, 190, 226, 262, 342, 380, 418, 470];
const added = [226, 380];

function TimelineArt() {
  return (
    <svg className="tile-art" viewBox="0 0 540 340" aria-hidden="true">
      {[
        { y: 116, marks: before },
        { y: 224, marks: after }
      ].map((row) => (
        <g key={row.y}>
          <rect x="36" y={row.y - 40} width="468" height="80" rx="20" fill="var(--art-1)" />
          {row.marks.map((x) => {
            const isNew = row.marks === after && added.includes(x);

            return (
              <rect
                key={x}
                x={x - 4}
                y={row.y - (isNew ? 26 : 16)}
                width="8"
                height={isNew ? 52 : 32}
                rx="4"
                fill={isNew ? "var(--accent)" : "var(--art-3)"}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function CitationArt() {
  return (
    <svg className="tile-art" viewBox="0 0 540 340" aria-hidden="true">
      <rect x="58" y="52" width="180" height="300" rx="18" fill="var(--art-1)" />
      <g fill="var(--art-2)">
        {[84, 108, 132, 204, 228, 252, 276].map((y, index) => (
          <rect key={y} x="82" y={y} width={index % 3 === 2 ? 92 : 132} height="10" rx="5" />
        ))}
      </g>
      <rect x="76" y="152" width="144" height="38" rx="10" fill="var(--accent-soft)" />
      <rect x="82" y="159" width="132" height="9" rx="4.5" fill="var(--accent)" />
      <rect x="82" y="174" width="86" height="9" rx="4.5" fill="var(--accent)" />
      <path d="M220 171 C 262 171 258 176 296 176" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <rect x="296" y="110" width="196" height="132" rx="26" fill="var(--art-1)" />
      <g fill="var(--art-3)">
        <rect x="322" y="138" width="144" height="10" rx="5" />
        <rect x="322" y="171" width="100" height="10" rx="5" />
        <rect x="322" y="204" width="122" height="10" rx="5" />
      </g>
      <circle cx="444" cy="176" r="12" fill="var(--accent)" />
    </svg>
  );
}

const artBySlug = {
  "enterprise-nids-network-detection-platform": NetworkArt,
  "windows-dfir-timeline-diff-engine": TimelineArt,
  "securerag-evalops": CitationArt
};

export function ProjectArt({ slug }) {
  const Art = artBySlug[slug];
  return Art ? <Art /> : null;
}
