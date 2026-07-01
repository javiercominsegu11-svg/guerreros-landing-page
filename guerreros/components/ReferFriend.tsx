"use client";

import { useState } from "react";
import { Users, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReferFriend() {
  const [copied, setCopied] = useState(false);
  const referralLink = "guerreros.com/r/00034";

  function copyLink() {
    navigator.clipboard?.writeText(`https://${referralLink}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto max-w-sm">
      <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-line text-smoke">
        <Users className="h-4 w-4" />
      </div>
      <p className="font-display text-xl text-bone">INVITE 5, GET YOUR NEXT SHIRT FREE.</p>
      <p className="mt-2 font-body text-sm text-smoke">
        Share your link. When 5 friends preorder, your next unit ships on us.
      </p>

      <div className="mt-6 flex items-center gap-2 border border-line bg-void px-4 py-3">
        <span className="flex-1 truncate font-mono text-xs text-smoke">{referralLink}</span>
        <button
          onClick={copyLink}
          className="flex items-center gap-1 font-mono text-xs uppercase tracking-widest2 text-tactical"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-8 rounded-full ${i === 0 ? "bg-tactical" : "bg-line"}`}
          />
        ))}
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
        1 / 5 referrals
      </p>
    </div>
  );
}
