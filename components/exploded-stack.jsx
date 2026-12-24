"use client";

import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { StackFigure } from "@/components/stack-figure";

// The block opens over the first part of the scroll, then each stage lights in turn.
const OPEN_BY = 0.28;
const LAST_STAGE_BY = 0.94;

function easeInOut(value) {
  return value < 0.5 ? 2 * value * value : 1 - (-2 * value + 2) ** 2 / 2;
}

export function ExplodedStack({ title, systemMap, href, linkLabel }) {
  const { nodes, edges } = systemMap;
  const trackRef = useRef(null);
  const figureRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"]
  });

  function update(progress) {
    const pinned = window.matchMedia(
      "(min-width: 821px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!pinned) {
      figureRef.current?.style.removeProperty("--spread");
      setActiveIndex(-1);
      return;
    }

    const spread = easeInOut(Math.min(1, Math.max(0, progress / OPEN_BY)));
    figureRef.current?.style.setProperty("--spread", spread.toFixed(4));

    const stage = Math.floor(((progress - OPEN_BY) / (LAST_STAGE_BY - OPEN_BY)) * nodes.length);
    setActiveIndex(progress < OPEN_BY ? -1 : Math.min(nodes.length - 1, stage));
  }

  useMotionValueEvent(scrollYProgress, "change", update);

  useEffect(() => {
    const sync = () => update(scrollYProgress.get());

    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return (
    <section className="inside" aria-labelledby="inside-title">
      <div className="inside-track" ref={trackRef}>
        <div className="inside-pin">
          <div className="wrap inside-grid">
            <div className="inside-copy">
              <h2 id="inside-title" className="title">
                {title}
              </h2>
              <ol className="stages">
                {nodes.map((node, index) => {
                  const handoff = edges.find((edge) => edge.from === node.id);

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
              <Link href={href} className="more">
                {linkLabel}
              </Link>
            </div>
            <StackFigure nodes={nodes} activeIndex={activeIndex} ref={figureRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
