"use client";

import { motion } from "framer-motion";
import { CONTACT_EMAIL, PAST_STATS } from "./siteConfig";

// ─────────────────────────────────────────────────────────────
// WINTER SPONSORS — add an entry only after the sponsor has
// confirmed for Winter. Put the logo file under /public/sponsors.
//   { name: "Acme", url: "https://acme.com", logo: "/sponsors/acme.png",
//     width: "w-52 md:w-64" }          // width is optional
// While there are fewer than MIN_FOR_GRID, the
// "Sponsor ForgeHacks Winter" box is shown too.
// ─────────────────────────────────────────────────────────────
const winterSponsors = [];
const MIN_FOR_GRID = 3;

export default function Sponsors() {
  const showCta = winterSponsors.length < MIN_FOR_GRID;

  return (
    <section id="sponsors" className="relative py-28 px-6">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="eyebrow">Backed by</span>
          <h2 className="font-display text-h2 font-bold mt-3">
            Sponsors & partners.
          </h2>
        </motion.div>

        {winterSponsors.map((sponsor) => (
          <motion.div
            key={sponsor.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`mx-auto mb-8 ${sponsor.width || "w-52 md:w-64"}`}
          >
            <a href={sponsor.url} target="_blank" rel="noopener noreferrer">
              <img
                src={sponsor.logo}
                alt={`${sponsor.name} logo`}
                className="w-full h-auto object-contain"
              />
            </a>
          </motion.div>
        ))}

        {showCta && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl glass p-10 md:p-14 text-center"
          >
            <h3 className="font-display text-h3 font-semibold">
              Sponsor ForgeHacks December
            </h3>
            <p className="text-mist mt-3 max-w-md mx-auto">
              Our October event drew {PAST_STATS.registered.toLocaleString("en-US")} registered
              students from {PAST_STATS.countries} countries. Put your brand in
              front of them this month.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Sponsoring%20ForgeHacks%20December%202026`}
              className="inline-block mt-6 rounded-full bg-gradient-to-r from-ember to-gold px-7 py-3 font-semibold text-void shadow-ember hover:shadow-[0_0_50px_rgba(47,123,255,0.5)] transition-shadow"
            >
              Email {CONTACT_EMAIL}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
