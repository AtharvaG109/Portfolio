import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site-data";

export const shareImageSize = { width: 1200, height: 630 };

const HALF_WIDTH = 170;
const HALF_HEIGHT = 98;
const THICKNESS = 16;

// The same exploded stack the site uses, drawn flat: one plane per stage.
function StackDrawing({ count }) {
  const gap = Math.min(84, 330 / Math.max(1, count - 1));
  const height = HALF_HEIGHT * 2 + THICKNESS + gap * (count - 1);
  const cx = HALF_WIDTH;

  return (
    <svg width={HALF_WIDTH * 2} height={height} viewBox={`0 0 ${HALF_WIDTH * 2} ${height}`}>
      {Array.from({ length: count }, (_, index) => count - 1 - index).map((index) => {
        const cy = HALF_HEIGHT + index * gap;
        const top = index === 0;

        return (
          <g key={index}>
            <path
              d={`M0 ${cy} L${cx} ${cy + HALF_HEIGHT} v${THICKNESS} L0 ${cy + THICKNESS} Z`}
              fill={top ? "#123f94" : "#1b1e24"}
            />
            <path
              d={`M${cx * 2} ${cy} L${cx} ${cy + HALF_HEIGHT} v${THICKNESS} L${cx * 2} ${cy + THICKNESS} Z`}
              fill={top ? "#1b56c2" : "#262a32"}
            />
            <path
              d={`M${cx} ${cy - HALF_HEIGHT} L${cx * 2} ${cy} L${cx} ${cy + HALF_HEIGHT} L0 ${cy} Z`}
              fill={top ? "#2f74f0" : "#3a3f4a"}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function createShareImage({ title, copy, planes = 0 }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          color: "#16181d"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: planes ? 640 : 1000,
            height: "100%"
          }}
        >
          <div style={{ display: "flex", fontSize: 30 }}>{siteConfig.name}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: title.length > 34 ? 64 : 80,
                letterSpacing: "-0.04em",
                lineHeight: 1.05
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                color: "#5f6570",
                fontSize: 32,
                lineHeight: 1.35
              }}
            >
              {copy}
            </div>
          </div>
        </div>
        {planes ? <StackDrawing count={planes} /> : null}
      </div>
    ),
    shareImageSize
  );
}
