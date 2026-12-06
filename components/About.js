"use client";

import { motion } from "framer-motion";
import NeuralField from "./NeuralField";
import BuildVisual from "./BuildVisual";

const paragraphs = [
  "ForgeHacks is a free, fully online hackathon for students. We built it so anyone, anywhere, can spend a few days making something real with AI, whatever their experience.",
  "Whether you're experimenting with generative AI, building agents, or making a tool you wish existed, pick a track and start. Work solo or with a team.",
  "ForgeHacks December runs December 19 to 27. Our first event in October brought in builders from 82 countries, and we're doing it again.",
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Why ForgeHacks
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-h2 font-bold mt-3 mb-8"
          >
            Where students <span className="text-gradient">forge</span>
            <br /> the future with AI.
          </motion.h2>

          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
                className="text-mist leading-relaxed"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-square rounded-3xl glass overflow-hidden"
        >
          <NeuralField className="absolute inset-0 w-full h-full" nodeCount={18} />
          <BuildVisual />
        </motion.div>
      </div>
    </section>
  );
}
