"use client";

import { motion } from "framer-motion";
import { EARLY_ATHLETES } from "@/lib/config";
import { Swords } from "lucide-react";

export function EarlyAthletes() {
  return (
    <section className="bg-void px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <p className="eyebrow mb-3">Social Proof</p>
        <h2 className="font-display text-4xl text-bone sm:text-5xl">EARLY ATHLETES</h2>
        <p className="mx-auto mt-4 max-w-md font-body text-sm text-smoke">
          A roster of fighters, coaches, and grinders is joining the movement. Slots are
          reserved — announcements coming with the drop.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {EARLY_ATHLETES.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="flex flex-col items-center gap-3 border border-line bg-surface p-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-line text-smoke">
                <Swords className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                {a.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest2 text-line">
                {a.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
