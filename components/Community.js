"use client";

import { motion } from "framer-motion";
import Judges from "./Judges";
import Mentors from "./Mentors";
import Ambassadors from "./Ambassadors";

// One section, one title. Judges, Mentors and Ambassadors each get a small
// subtitle (see `GroupLabel` below) instead of their own big heading.
export default function Community() {
  return (
    <section id="community" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-ember/10 blur-[170px] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="font-display text-h2 font-bold text-center mb-20"
        >
          ForgeHacks 2026 <span className="text-gradient">community</span>
        </motion.h2>

        <Judges />
        <Mentors />
        <Ambassadors />
      </div>
    </section>
  );
}
