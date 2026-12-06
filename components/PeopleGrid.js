"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

function LinkedInIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

// Current column count: 1 on phones, `tablet` from 640px, `desktop` from 1024px.
// Used only to decide which direction a hovered card grows and which way its
// neighbours shift. The layout itself is pure CSS (see `gridClass` below).
function useColumns(tablet, desktop) {
  const [cols, setCols] = useState(desktop);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w < 640 ? 1 : w < 1024 ? tablet : desktop);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [tablet, desktop]);
  return cols;
}

/**
 * people:    [{ name, title, image, bio, linkedin }]
 * desktop:   columns from 1024px (5 for judges, 3 for mentors)
 * tablet:    columns from 640px up to 1024px
 * cellHeight: Tailwind height class for one grid cell at rest (sm and up)
 * hoverWidth: Tailwind width class for a hovered card (sm and up)
 *
 * Phones (<640px) get a single column with every bio visible and no hover.
 * From 640px up, a hovered/tapped card grows wider and taller and overlaps its
 * neighbours, which shift slightly away.
 */
export default function PeopleGrid({
  people,
  desktop = 5,
  tablet = 3,
  cellHeight = "sm:h-[212px]",
  hoverWidth = "sm:w-[340px]",
  gridClass,
}) {
  const [active, setActive] = useState(null);
  const cols = useColumns(tablet, desktop);

  const activePos =
    active === null ? null : { r: Math.floor(active / cols), c: active % cols };

  const shiftFor = (i) => {
    if (activePos === null || cols === 1 || i === active) return { x: 0, y: 0 };
    const dr = Math.floor(i / cols) - activePos.r;
    const dc = (i % cols) - activePos.c;
    const dist = Math.hypot(dr, dc);
    const strength = dist <= 1.5 ? 26 : dist <= 2.5 ? 10 : 0;
    // Rows are shorter than columns are wide, so push vertically a bit harder.
    return {
      x: (dc / dist) * strength,
      y: (dr / dist) * strength * 1.2,
    };
  };

  return (
    <div className={`grid grid-cols-1 gap-4 ${gridClass}`}>
      {people.map((person, i) => {
        const open = active === i;
        const col = i % cols;
        const anchor =
          cols === 1
            ? ""
            : col === 0
            ? "sm:left-0"
            : col === cols - 1
            ? "sm:right-0"
            : "sm:left-1/2 sm:-translate-x-1/2";
        const { x, y } = shiftFor(i);

        return (
          <motion.div
            key={person.name + i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 5) * 0.05 }}
            className={`relative ${cellHeight} ${open ? "z-30" : "z-0"}`}
          >
            <motion.div
              animate={{ x, y }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="sm:relative sm:h-full"
            >
              <div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive((a) => (a === i ? null : a))}
                onFocus={() => setActive(i)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setActive((a) => (a === i ? null : a));
                }}
                onClick={() => setActive((a) => (a === i ? null : i))}
                tabIndex={0}
                className={`glass rounded-2xl flex flex-col items-center text-center cursor-pointer outline-none focus-visible:border-flare/60 p-4
                  sm:absolute sm:top-0 sm:min-h-full sm:transition-[width,box-shadow] sm:duration-300
                  ${anchor}
                  ${open ? `${hoverWidth} sm:shadow-[0_20px_60px_rgba(0,0,0,0.65),0_0_40px_rgba(47,123,255,0.25)] sm:border-flare/50 sm:bg-abyss` : "sm:w-full"}`}
              >
                <div className="relative h-16 w-16 shrink-0 rounded-full overflow-hidden border border-white/10 bg-white/5">
                  {person.image ? (
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-mist font-display text-lg">
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  )}
                </div>

                <h3 className="font-display font-semibold text-sm mt-3 leading-snug">
                  {person.name}
                </h3>
                <p
                  className={`text-[11px] text-mist mt-1 leading-snug ${
                    open ? "" : "sm:line-clamp-2"
                  }`}
                >
                  {person.title}
                </p>

                {/* Bio: always open on phones; opens on hover/tap from 640px up. */}
                <div
                  className={`grid w-full transition-[grid-template-rows] duration-300 ease-in-out ${
                    open ? "sm:grid-rows-[1fr]" : "sm:grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-4 mt-4 border-t border-white/10 flex flex-col items-center gap-3">
                      {person.linkedin && (
                        <a
                          href={person.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 text-xs font-medium text-mist hover:text-flare hover:border-flare/50 transition-colors"
                        >
                          <LinkedInIcon />
                          LinkedIn
                        </a>
                      )}
                      {person.bio && person.bio !== "---" && (
                        <p className="text-xs text-mist leading-relaxed">
                          {person.bio}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function GroupLabel({ children }) {
  return (
    <div className="text-center mb-8">
      <span className="eyebrow">{children}</span>
    </div>
  );
}
