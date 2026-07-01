"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/Countdown";
import { usePreorder } from "@/lib/preorder-context";
import { SITE, RESERVED_UNITS, TOTAL_UNITS } from "@/lib/config";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const { open } = usePreorder();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-void px-5 pb-14 pt-32 sm:px-8"
    >
      {/* Cinematic backdrop — placeholder for hero video/image */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.55] grayscale contrast-125"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=2000&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-transparent" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="eyebrow mb-6"
      >
        First Drop · Limited to {TOTAL_UNITS} Units
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="font-display text-[13vw] leading-[0.9] text-bone sm:text-6xl md:text-7xl lg:text-8xl"
      >
        ONLY FOR THE
        <br />
        HARD TO KILL.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="mt-6 max-w-md font-body text-sm leading-relaxed text-smoke sm:text-base"
      >
        {SITE.brand} is not a clothing brand for everyone. It's built for the ones who train
        when no one is watching. Our first collection is capped at {TOTAL_UNITS} pieces —
        {" "}{RESERVED_UNITS} are already claimed.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="mt-9 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <Button size="lg" onClick={() => open()}>
          Preorder Now
        </Button>

        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
            Launch Countdown
          </p>
          <Countdown />
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 right-5 hidden text-smoke sm:right-8 sm:block"
      >
        <ArrowDown className="h-5 w-5" strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}
