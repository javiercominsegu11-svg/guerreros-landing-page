import { SITE } from "@/lib/config";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line bg-void px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg text-bone">{SITE.brand}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
            {SITE.tagline}
          </p>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="flex h-10 w-10 items-center justify-center border border-line text-smoke transition-colors hover:border-tactical hover:text-tactical"
          aria-label="Instagram"
        >
          <Instagram className="h-4 w-4" />
        </a>

        <p className="font-mono text-[10px] uppercase tracking-widest2 text-line">
          © {new Date().getFullYear()} {SITE.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
