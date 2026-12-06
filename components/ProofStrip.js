"use client";

import { motion } from "framer-motion";
import { PAST_STATS } from "./siteConfig";

export default function ProofStrip() {
  const items = [
    `${PAST_STATS.registered.toLocaleString("en-US")} registered`,
    `${PAST_STATS.countries} countries`,
    `${PAST_STATS.projects} projects`,
    `${PAST_STATS.sponsors} sponsors`,
  ];

  return (
    <section aria-label="ForgeHacks 2026 results" className="relative px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl glass rounded-3xl px-6 py-6 text-center"
      >
        <p className="font-display text-base md:text-xl font-semibold leading-relaxed">
          <span className="text-gradient">ForgeHacks 2026:</span>{" "}
          {items.map((item, i) => (
            <span key={item}>
              {i > 0 && <span className="text-white/30 mx-2">·</span>}
              <span className="whitespace-nowrap">{item}</span>
            </span>
          ))}
        </p>
      </motion.div>
    </section>
  );
}
