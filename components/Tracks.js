"use client";

import { motion } from "framer-motion";

const tracks = [
  {
    name: "AI + Education",
    blurb: "Tools that help people learn, teach or study.",
  },
  {
    name: "AI for Social Good",
    blurb: "Projects that improve health or fight climate change.",
  },
  {
    name: "AI + Cybersecurity",
    blurb: "Tools that protect people, data and systems.",
  },
  {
    name: "Open Innovation",
    blurb: "Anything else, including business and creative projects.",
  },
];

function TrackCard({ track, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="rounded-2xl glass p-7 flex flex-col gap-3"
    >
      <h3 className="font-display text-xl font-semibold">{track.name}</h3>
      <p className="text-sm text-mist leading-relaxed">{track.blurb}</p>
    </motion.div>
  );
}

export default function Tracks() {
  return (
    <section id="tracks" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <span className="eyebrow">Four Tracks</span>
          <h2 className="font-display text-h2 font-bold mt-3">
            Build within the theme.
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-mist text-center max-w-xl mx-auto mb-16 text-sm"
        >
          Pick the track that fits your idea and build an AI project for it.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-6">
          {tracks.map((track, i) => (
            <TrackCard key={track.name} track={track} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
