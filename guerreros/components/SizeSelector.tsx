"use client";

import { Size } from "@/lib/config";
import { cn } from "@/lib/utils";

export function SizeSelector({
  sizes,
  value,
  onChange,
}: {
  sizes: Size[];
  value: Size | null;
  onChange: (size: Size) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          role="radio"
          aria-checked={value === size}
          onClick={() => onChange(size)}
          className={cn(
            "flex h-9 w-9 items-center justify-center border font-mono text-xs transition-colors",
            value === size
              ? "border-tactical bg-tactical text-void"
              : "border-line text-bone hover:border-bone"
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
