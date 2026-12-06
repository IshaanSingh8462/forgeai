"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const days = [
  {
    label: "Saturday",
    date: "Dec 19",
    events: [
      { title: "Hacking starts", desc: "Form a team or go solo and start building." },
    ],
  },
  {
    label: "Sunday",
    date: "Dec 27",
    events: [
      { title: "Submissions close", desc: "Submit your project on Devpost before the deadline." },
    ],
  },
  {
    label: "Sunday 2",
    date: "Jan 3",
    events: [
      { title: "Winners announced", desc: "Winners are announced for every track." },
    ],
  },
  {
    label: "Friday",
    date: "Jan 15",
    events: [
      { title: "All prizes paid", desc: "Every prize is paid out within two weeks of the announcement." },
    ],
  },
];

export default function Schedule() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineHeight = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="schedule" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="eyebrow">Dec 19 – Jan 15</span>
          <h2 className="font-display text-h2 font-bold mt-3">The schedule.</h2>
        </motion.div>

        <div ref={containerRef} className="relative">
          <div className="absolute z-0 left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineHeight }}
            className="absolute z-0 left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-ember via-gold to-flare origin-top md:-translate-x-1/2"
          />
          
          <div className="relative z-10 space-y-20">
            {days.map((day, dayIndex) => (
              <div key={day.label} className="relative">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-4 mb-8 md:justify-center"
                >
                  <div className="relative z-10 h-14 w-14 rounded-full glass flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-gold text-sm">
                      {day.date}
                    </span>
                  </div>
                  <span className="font-display text-h3 font-semibold md:absolute md:left-[calc(50%+3.5rem)]">
                    {day.label}
                  </span>
                </motion.div>
 
                <div className="space-y-6 pl-[70px] md:pl-0">
                  {day.events.map((event, i) => {
                    const alignRight = dayIndex % 2 === 0 ? i % 2 === 1 : i % 2 === 0;
                    return (
                      <motion.div
                        key={event.title}
                        initial={{
                          opacity: 0,
                          x: alignRight ? 40 : -40,
                        }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className={`md:w-[calc(50%-3rem)] ${
                          alignRight ? "md:ml-auto" : ""
                        }`}
                      >
                        <div className="glass rounded-2xl p-5">
                          <h4 className="font-display font-semibold">
                            {event.title}
                          </h4>
                          <p className="text-sm text-mist mt-1">{event.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}