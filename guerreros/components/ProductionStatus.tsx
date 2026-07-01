"use client";

import { motion } from "framer-motion";
import { PRODUCTION_STATUS } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function ProductionStatus() {
  return (
    <section className="border-y border-line bg-surface px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow mb-10 text-center">Production Status</p>

        <div className="relative flex items-start justify-between">
          <div className="absolute left-0 right-0 top-3 h-px bg-line" />
          {PRODUCTION_STATUS.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative z-10 flex flex-1 flex-col items-center gap-3 text-center"
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border",
                  step.status === "done" && "border-tactical bg-tactical text-void",
                  step.status === "active" &&
                    "border-tactical bg-void text-tactical animate-pulseSlow",
                  step.status === "pending" && "border-line bg-void text-smoke"
                )}
              >
                {step.status === "done" ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-widest2",
                  step.status === "pending" ? "text-smoke" : "text-bone"
                )}
              >
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
