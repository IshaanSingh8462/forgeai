"use client";

import { motion } from "framer-motion";

// ─────────────────────────────────────────────────────────────
// CASH PRIZES — only add an entry once the money is in the HCB
// account. While this array is empty the section shows
// "Prizes announced December 14" instead of any amounts.
//   { label: "1st Place", amount: "$500" }
// ─────────────────────────────────────────────────────────────
const cashPrizes = [];

// ─────────────────────────────────────────────────────────────
// CREDITS & PERKS — add one entry per sponsor as they confirm.
//   { sponsor, headline, desc, url, logo (optional, under /public) }
// ─────────────────────────────────────────────────────────────
const perks = [];

function CashCard({ prize, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-3xl glass px-6 py-9 text-center"
    >
      <span className="eyebrow">{prize.label}</span>
      <span className="block font-display text-4xl md:text-5xl font-bold text-gradient mt-3">
        {prize.amount}
      </span>
      {prize.desc && (
        <p className="text-mist text-sm mt-3 leading-relaxed">{prize.desc}</p>
      )}
    </motion.div>
  );
}

function PerkCard({ perk, index }) {
  const body = (
    <>
      {perk.logo && (
        <div className="h-20 w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
          <img
            src={perk.logo}
            alt={`${perk.sponsor} logo`}
            className="h-14 w-14 object-contain"
          />
        </div>
      )}
      <div>
        <span className="eyebrow">perk · {perk.sponsor}</span>
        <p className="font-display text-2xl md:text-3xl font-bold mt-1 text-gold">
          {perk.headline}
        </p>
        {perk.desc && (
          <p className="text-mist text-sm mt-2 max-w-xl">{perk.desc}</p>
        )}
      </div>
    </>
  );

  const className =
    "rounded-3xl glass p-7 md:p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left border border-white/10 transition-all hover:border-white/20";

  const motionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5, delay: index * 0.1 },
  };

  if (perk.url) {
    return (
      <motion.a
        href={perk.url}
        target="_blank"
        rel="noopener noreferrer"
        {...motionProps}
        className={`${className} block hover:scale-[1.01]`}
      >
        {body}
      </motion.a>
    );
  }
  return (
    <motion.div {...motionProps} className={className}>
      {body}
    </motion.div>
  );
}

export default function Prizes() {
  const hasCash = cashPrizes.length > 0;

  return (
    <section id="prizes" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="eyebrow">Prizes</span>
          <h2 className="font-display text-h2 font-bold mt-3">
            What you'll walk away with.
          </h2>
        </motion.div>

        {hasCash ? (
          <div
            className="grid gap-6 mb-10"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
          >
            {cashPrizes.map((prize, i) => (
              <CashCard key={prize.label} prize={prize} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl glass px-6 py-14 text-center mb-10"
          >
            <span className="font-display text-3xl md:text-5xl font-bold text-gradient">
              Prizes announced December 14
            </span>
          </motion.div>
        )}

        {perks.length > 0 && (
          <div className="flex flex-col gap-6 mb-10">
            {perks.map((perk, i) => (
              <PerkCard key={perk.sponsor + i} perk={perk} index={i} />
            ))}
          </div>
        )}

        <p className="text-center text-mist text-sm">
          All prizes are paid within two weeks of winners being announced.
        </p>
      </div>
    </section>
  );
}
