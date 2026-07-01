"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "@/lib/config";
import { formatPrice } from "@/lib/utils";
import { SizeSelector } from "@/components/SizeSelector";
import { Button } from "@/components/ui/button";
import { usePreorder } from "@/lib/preorder-context";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const [size, setSize] = useState<Product["sizes"][number] | null>(null);
  const { open } = usePreorder();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="group flex flex-col border border-line bg-surface"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover grayscale contrast-125 transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
        {/* Scan-line signature accent, revealed on hover */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-tactical/10 to-transparent animate-scan" />
        </div>
        <span className="absolute left-3 top-3 bg-void/80 px-2 py-1 font-mono text-[10px] uppercase tracking-widest2 text-tactical backdrop-blur-sm">
          {product.codename}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-xl text-bone">{product.name}</h3>
          <p className="mt-1 font-body text-sm text-smoke">{product.description}</p>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl text-bone">
            {formatPrice(product.price)}
          </span>
          <span className="font-mono text-sm text-smoke line-through">
            {formatPrice(product.compareAtPrice)}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-tactical">
            Early Supporter
          </span>
        </div>

        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
            Size
          </p>
          <SizeSelector sizes={product.sizes} value={size} onChange={setSize} />
        </div>

        <Button className="mt-auto w-full" onClick={() => open(product)}>
          Preorder Now
        </Button>
      </div>
    </motion.div>
  );
}
