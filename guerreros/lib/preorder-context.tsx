"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Product } from "@/lib/config";

interface PreorderContextValue {
  isOpen: boolean;
  product: Product | null;
  open: (product?: Product) => void;
  close: () => void;
}

const PreorderContext = createContext<PreorderContextValue | null>(null);

export function PreorderProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  const open = useCallback((p?: Product) => {
    setProduct(p ?? null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, product, open, close }), [isOpen, product, open, close]);

  return <PreorderContext.Provider value={value}>{children}</PreorderContext.Provider>;
}

export function usePreorder() {
  const ctx = useContext(PreorderContext);
  if (!ctx) throw new Error("usePreorder must be used within PreorderProvider");
  return ctx;
}
