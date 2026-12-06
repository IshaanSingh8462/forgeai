"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { DEVPOST_URL, DISCORD_URL, CONTACT_EMAIL } from "./siteConfig";

const linkClass = "text-gold hover:text-ember underline font-medium transition-colors";

// Display copy (JSX allowed, used for the on-page accordion).
export const faqs = [
  {
    q: "Is it free?",
    a: "Yes, it's free to enter.",
  },
  {
    q: "Who can join?",
    a: "Students. Any current student anywhere in the world can take part, and first-time hackers are welcome.",
  },
  {
    q: "What is the team size?",
    a: (
      <>
        You can compete solo or in a team of up to four. To find teammates, join
        the{" "}
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Discord
        </a>{" "}
        and go to the <strong>#team-finder</strong> channel.
      </>
    ),
  },
  {
    q: "Do I need AI experience?",
    a: "No. ForgeHacks is open to every experience level, and using AI in your project is encouraged but not required.",
  },
  {
    q: "How are prizes paid?",
    a: "All prizes are paid within two weeks of winners being announced. Winners are announced January 3 and all prizes are paid by January 15.",
  },
  {
    q: "When is ForgeHacks December 2026?",
    a: "Hacking starts December 19 and submissions close December 27. Winners are announced January 3.",
  },
  {
    q: "Is ForgeHacks online?",
    a: "Yes. It's fully online, so you can take part from anywhere with an internet connection.",
  },
  {
    q: "How do I register?",
    a: (
      <>
        Register on our{" "}
        <a href={DEVPOST_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Devpost page
        </a>
        .
      </>
    ),
  },
  {
    q: "What should I build?",
    a: "Anything you like. Pick one of the four tracks, or choose Open Innovation if your idea doesn't fit the others.",
  },
  {
    q: "Can I use existing code or open-source libraries?",
    a: "Yes. Frameworks, libraries and boilerplate are fair game. The core logic of your submission needs to be your own.",
  },
  {
    q: "I have more questions. Who can I ask?",
    a: (
      <>
        Join the{" "}
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Discord
        </a>{" "}
        or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
          {CONTACT_EMAIL}
        </a>
        .
      </>
    ),
  },
];

// Plain-text mirror of the above, in the same order, for JSON-LD FAQPage
// schema (Answer.text must be a string, not JSX). Keep these two arrays
// in sync when editing FAQ copy.
export const faqSchema = [
  { q: "Is ForgeHacks free?", a: "Yes, it's free to enter." },
  { q: "Who can join ForgeHacks?", a: "Students. Any current student anywhere in the world can take part, and first-time hackers are welcome." },
  { q: "What is the team size at ForgeHacks?", a: "You can compete solo or in a team of up to four. Teammates can be found in the ForgeHacks Discord." },
  { q: "Do I need AI experience for ForgeHacks?", a: "No. ForgeHacks is open to every experience level, and using AI in your project is encouraged but not required." },
  { q: "How are ForgeHacks prizes paid?", a: "All prizes are paid within two weeks of winners being announced. Winners are announced January 3 and all prizes are paid by January 15." },
  { q: "When is ForgeHacks December 2026?", a: "Hacking starts December 19 and submissions close December 27. Winners are announced January 3." },
  { q: "Is ForgeHacks online?", a: "Yes. It's fully online, so students can take part from anywhere with an internet connection." },
  { q: "How do I register for ForgeHacks?", a: "Register on the ForgeHacks Devpost page, linked from the Register on Devpost button on the site." },
  { q: "What can I build at ForgeHacks?", a: "Anything you like. Pick one of the four tracks: AI + Education, AI for Social Good, AI + Cybersecurity, or Open Innovation." },
  { q: "Can I use open-source code at ForgeHacks?", a: "Yes. Frameworks, libraries and boilerplate are allowed, but the core logic of each submission must be original work." },
  { q: "How can I get help during ForgeHacks?", a: "Ask in the ForgeHacks Discord or email team@forgehacks.dev." },
];

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left"
      >
        <span className="font-display font-semibold">{faq.q}</span>
        <span
          className={`shrink-0 h-7 w-7 rounded-full flex items-center justify-center border transition-colors ${
            isOpen
              ? "border-flare text-flare shadow-flare"
              : "border-white/15 text-mist"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-6 pb-5 text-mist text-sm leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-28 px-6">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="eyebrow">Questions</span>
          <h2 className="font-display text-h2 font-bold mt-3">
            Good to know.
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
