import React, { useState, useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./ScrollPortraitWall.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function buildLayout(count, cols) {
  const rows = [];
  let i = 0;
  let r = 0;
  while (i < count) {
    const row = new Array(cols).fill(-1);
    const a = (r * 2 + (r % 2)) % cols;
    row[a] = i++;
    if (r % 3 === 0 && i < count) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      row[b] = i++;
    }
    rows.push(row);
    r++;
  }
  return rows;
}

function useResponsiveColumns(desired) {
  const [cols, setCols] = useState(desired);

  useEffect(() => {
    const sm = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      if (lg.matches) setCols(desired);
      else if (sm.matches) setCols(Math.min(desired, 3));
      else setCols(Math.min(desired, 2));
    };
    update();
    sm.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      sm.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, [desired]);

  return cols;
}

const DEMO_SPEAKERS = [
  { name: "Alex Johnson", role: "CEO & Founder", src: "/images/hero.png" },
  { name: "Sarah Chen", role: "CTO", src: "/images/about.png" },
  { name: "Marcus Rivera", role: "Lead Designer", src: "/images/sponsor.png" },
  { name: "Emily Watson", role: "Product Manager", src: "/images/steam.png" },
  { name: "David Kim", role: "Senior Developer", src: "/images/hero.png" },
  { name: "Lisa Thompson", role: "Marketing Director", src: "/images/about.png" },
  { name: "James Wilson", role: "UX Researcher", src: "/images/sponsor.png" },
  { name: "Rachel Green", role: "Data Scientist", src: "/images/steam.png" },
  { name: "Michael Brown", role: "DevOps Engineer", src: "/images/hero.png" },
  { name: "Anna Davis", role: "Content Strategist", src: "/images/about.png" },
];

export function ScrollPortraitWall({
  title = "Our Leaders",
  date = "",
  hint = "scroll down to meet them",
  speakers = DEMO_SPEAKERS,
  columns = 4,
  showCaptions = true,
  className = "",
}) {
  const root = useRef(null);
  const hintRef = useRef(null);
  const cols = useResponsiveColumns(Math.max(1, columns));
  const layout = useMemo(
    () => buildLayout(speakers.length, cols),
    [speakers.length, cols],
  );

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const items = gsap.utils.toArray(".spw-item");

      if (reduce) {
        gsap.set(items, { scale: 1 });
        return;
      }

      gsap.to(hintRef.current, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=40%",
          scrub: true,
        },
      });

      items.forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          })
          .fromTo(
            el,
            { scale: 0 },
            { scale: 1, ease: "power2.out", duration: 0.5 },
          )
          .to(el, { scale: 0, ease: "power2.in", duration: 0.5 });
      });
    },
    { scope: root, dependencies: [cols], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-label={title} className={`spw-section ${className}`}>
      <div ref={hintRef} className="spw-hint-container">
        <span className="spw-hint-text">{hint}</span>
      </div>

      <div className="spw-sticky-title">
        <h2 className="spw-title">{title}</h2>
        {date && <p className="spw-date">{date}</p>}
      </div>

      <div className="spw-grid-container">
        {layout.map((row, ri) => (
          <div key={ri} className="spw-row">
            {row.map((idx, ci) => {
              if (idx === -1)
                return <div key={ci} className="spw-cell-empty" />;

              const s = speakers[idx];
              const origin = ci < cols / 2 ? "right bottom" : "left bottom";

              return (
                <div key={ci} className="spw-cell">
                  <div
                    className="spw-item"
                    style={{ transformOrigin: origin, transform: "scale(0)" }}
                  >
                    <img
                      src={s.src}
                      alt={s.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="spw-img"
                    />
                    {showCaptions && (
                      <div className="spw-caption">
                        <span className="spw-name">{s.name}</span>
                        <span className="spw-role">({s.role})</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ScrollPortraitWall;
