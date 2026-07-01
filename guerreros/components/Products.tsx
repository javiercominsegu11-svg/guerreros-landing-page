"use client";

import { motion } from "framer-motion";
import { PRODUCTS, RESERVED_UNITS, TOTAL_UNITS } from "@/lib/config";
import { ProductCard } from "@/components/ProductCard";

export function Products() {
  const pct = Math.round((RESERVED_UNITS / TOTAL_UNITS) * 100);

  return (
    <section id="products" className="bg-void px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">First Drop</p>
            <h2 className="font-display text-4xl text-bone sm:text-6xl">CHOOSE YOUR WEAPON</h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-xs"
          >
            <div className="mb-2 flex items-baseline justify-between font-mono text-xs">
              <span className="text-bone">
                {RESERVED_UNITS} / {TOTAL_UNITS}
              </span>
              <span className="text-smoke uppercase tracking-widest2">Units Reserved</span>
            </div>
            <div className="h-1.5 w-full bg-surface-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-tactical"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
