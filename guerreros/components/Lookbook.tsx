"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LOOKBOOK_IMAGES } from "@/lib/config";

export function Lookbook() {
  return (
    <section id="lookbook" className="bg-void px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto mb-12 flex max-w-7xl items-end justify-between sm:mb-16">
        <div>
          <p className="eyebrow mb-3">Field Notes</p>
          <h2 className="font-display text-4xl text-bone sm:text-6xl">LOOKBOOK</h2>
        </div>
        <p className="hidden max-w-[220px] text-right font-mono text-xs text-smoke sm:block">
          Underground gyms. Late-night rounds. The city after hours.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {LOOKBOOK_IMAGES.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            className={`relative aspect-[3/4] overflow-hidden bg-surface ${
              i === 0 ? "col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-[3/4]" : ""
            }`}
          >
            <Image
              src={src}
              alt="+GUERREROS lookbook"
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover grayscale contrast-125 transition duration-700 hover:grayscale-0 hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/50 via-transparent to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
