"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { usePreorder } from "@/lib/preorder-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { open } = usePreorder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled ? "bg-void/90 backdrop-blur-md border-b border-line" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="font-display text-lg tracking-wide text-bone sm:text-xl">
          <Image
          src="/assets/logogris.png"
          alt="+GUERREROS"
           width={170}
           height={45}
           priority
           />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {[
            ["Story", "#story"],
            ["Lookbook", "#lookbook"],
            ["Drop", "#products"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs uppercase tracking-widest2 text-smoke transition-colors hover:text-bone"
            >
              {label}
            </a>
          ))}
        </nav>
        <Button size="sm" onClick={() => open()} className="hidden sm:inline-flex">
          Preorder Now
        </Button>
        <Button size="sm" onClick={() => open()} className="sm:hidden" variant="outline">
          Preorder
        </Button>
      </div>
    </header>
  );
}
