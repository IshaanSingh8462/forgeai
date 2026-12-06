"use client";

import { motion } from "framer-motion";
import { GroupLabel } from "./PeopleGrid";

const ambassadors = [
  "Adam de Leeuw",
  "Arya Sanga",
  "Carter Wood",
  "Fatima AlNetaif",
  "Milan Štěrba",
  "Saharsh Losetty",
];

export default function Ambassadors() {
  return (
    <div id="ambassadors">
      <GroupLabel>Past ambassadors</GroupLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {ambassadors.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            className="group"
          >
            <div
              className="flex items-center justify-center min-h-[84px] px-6 py-5 rounded-2xl
                border border-white/10 bg-white/[0.03] transition-all duration-300
                hover:border-ember/50 hover:bg-ember/[0.06]"
            >
              <h3 className="font-display text-lg font-semibold text-center text-white transition-colors duration-300 group-hover:text-flare">
                {name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
