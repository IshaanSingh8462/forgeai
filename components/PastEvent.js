"use client";

import { motion } from "framer-motion";
import Stats from "./Stats";
import WinnerCard from "./WinnerCard";
import Community from "./Community";

// ─────────────────────────────────────────────────────────────
// ForgeHacks 2026 (October 3–10) results. Prize amounts and
// sponsor logos are intentionally not shown here.
// ─────────────────────────────────────────────────────────────
const MEDAL = {
  1: { ring: "border-gold/50", glow: "shadow-[0_0_60px_rgba(111,211,255,0.22)]", tone: "text-gold" },
  2: { ring: "border-white/20", glow: "shadow-[0_0_35px_rgba(255,255,255,0.06)]", tone: "text-white/70" },
  3: { ring: "border-ember/40", glow: "shadow-[0_0_35px_rgba(47,123,255,0.16)]", tone: "text-ember" },
};

const SIZES = { 1: "xl", 2: "lg", 3: "md" };

const topWinners = [
  {
    rank: 1,
    label: "1st Place Winner",
    winner: {
      project: "Prakira",
      members: ["Rofi Darmawan", "Gabriel Seto", "Zidane Zulfanali Hafid"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1227362-prakira",
    },
  },
  {
    rank: 2,
    label: "2nd Place Winner",
    winner: {
      project: "Aquapulse",
      members: ["Khả Lực"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1223137-aquapulse",
    },
  },
  {
    rank: 3,
    label: "3rd Place Winner",
    winner: {
      project: "PayZen: Payment Proof Verifier",
      members: ["Zunairah Maasfa Khan", "Syeda Alizah", "Syeda Umaima"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1222419-payzen-payment-proof-verifier",
    },
  },
];

const trackWinners = [
  {
    track: "AI + Healthcare",
    winner: {
      project: "AMR Lens",
      members: ["Sai Ruthvik Athota", "Matheus Goncalves da Costa Pereira"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1228204-amr-lens",
    },
  },
  {
    track: "AI + Education",
    winner: {
      project: "StudyMate",
      members: ["Bushra Magdy", "Layan Ismaeil", "Miriam Ahmed"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1212599-studymate",
    },
  },
  {
    track: "AI + Climate",
    winner: {
      project: "ReefSense",
      members: ["Glenn Putra Laymando", "Antonio Owen Putra Amadeus"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1217047-reefsense",
    },
  },
  {
    track: "AI + Business",
    winner: {
      project: "Lead Time",
      members: ["Nathan Quek"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1217561-lead-time",
    },
  },
  {
    track: "AI + Cybersecurity",
    winner: {
      project: "SecondLook",
      members: ["Adeel Falak Sher", "Raouf Khalid"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1226743-second-look",
    },
  },
  {
    track: "AI + Creativity",
    winner: {
      project: "IdeaForge",
      members: ["Nguyễn Cao Thông", "Huỳnh Thắm Ngô", "Trương Nhật Phát", "Tuấn Hùng Nguyễn"],
      devpost: "https://forgehacks-2026.devpost.com/submissions/1213507-ideaforge",
    },
  },
];

export default function PastEvent() {
  const byRank = (r) => topWinners.find((w) => w.rank === r);
  const podium = [byRank(2), byRank(1), byRank(3)];

  return (
    <div id="past-event" className="relative">
      <section className="relative pt-28 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="eyebrow">Past event</span>
            <h2 className="font-display text-h2 font-bold mt-3">
              ForgeHacks 2026
            </h2>
            <p className="text-mist mt-4 text-sm">October 3 – 10, 2026</p>
          </motion.div>
        </div>
      </section>

      <Stats />

      <section className="relative pb-20 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="eyebrow">Winners</span>
            <h3 className="font-display text-h3 font-semibold mt-3">
              Meet the winning projects.
            </h3>
          </motion.div>

          {/* Podium: 1st is the largest, 2nd a step smaller, 3rd smaller again.
              All three are bigger than the track-winner cards below. */}
          <div className="grid md:grid-cols-[1.1fr_1.5fr_1fr] gap-6 items-end mb-10">
            {podium.map((item, i) => (
              <div key={item.rank} className={i === 1 ? "order-first md:order-none" : ""}>
                <WinnerCard
                  winner={item.winner}
                  label={item.label}
                  accent={MEDAL[item.rank]}
                  size={SIZES[item.rank]}
                />
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trackWinners.map((item) => (
              <WinnerCard
                key={item.track}
                winner={item.winner}
                label={`${item.track} Winner`}
              />
            ))}
          </div>
        </div>
      </section>

      <Community />
    </div>
  );
}
