"use client";

import { motion } from "framer-motion";

const PRINCIPLES = [
  "Not made for everyone.",
  "Built for fighters.",
  "Discipline over comfort.",
  "Violence with purpose.",
];

export function BrandStory() {
  return (
    <section id="story" className="bg-void px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow mb-8">The Philosophy</p>

        <div className="space-y-3 sm:space-y-4">
          {PRINCIPLES.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="font-display text-3xl leading-[1.05] text-bone sm:text-5xl md:text-6xl"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 max-w-xl font-body text-sm leading-relaxed text-smoke sm:text-base"
        >
          Every piece is designed in the gym, not the boardroom. We take our cues from
          underground boxing clubs, late-night jiu-jitsu rounds, and the quiet discipline of
          people who show up when it's hardest. No hype drops. No mass production. Just gear
          built to survive what you put it through.
        </motion.p>
      </div>
    </section>
  );
}
