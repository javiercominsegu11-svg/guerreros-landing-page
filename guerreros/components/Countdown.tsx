"use client";

import { useEffect, useState } from "react";
import { LAUNCH_DATE } from "@/lib/config";

function getTimeLeft() {
  const diff = Math.max(0, new Date(LAUNCH_DATE).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: time?.days ?? 0 },
    { label: "Hrs", value: time?.hours ?? 0 },
    { label: "Min", value: time?.minutes ?? 0 },
    { label: "Sec", value: time?.seconds ?? 0 },
  ];

  return (
    <div className={compact ? "flex gap-3" : "flex gap-4 sm:gap-6"}>
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-4 sm:gap-6">
          <div className="flex flex-col items-center">
            <span
              className={
                (compact ? "text-xl" : "text-3xl sm:text-5xl") +
                " font-display tabular-nums text-bone tracking-wide"
              }
              suppressHydrationWarning
            >
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
              {u.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="text-line font-display text-xl sm:text-3xl -mt-4">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
