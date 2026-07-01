"use client";

import { Button } from "@/components/ui/button";
import { usePreorder } from "@/lib/preorder-context";
import { RESERVED_UNITS, TOTAL_UNITS } from "@/lib/config";

export function StickyCTA() {
  const { open, isOpen } = usePreorder();
  if (isOpen) return null;

  const remaining = TOTAL_UNITS - RESERVED_UNITS;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-void/95 p-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-smoke">
            {remaining} units left
          </p>
          <p className="font-display text-sm text-bone">Early Supporter Price</p>
        </div>
        <Button onClick={() => open()} className="flex-shrink-0">
          Preorder Now
        </Button>
      </div>
    </div>
  );
}
