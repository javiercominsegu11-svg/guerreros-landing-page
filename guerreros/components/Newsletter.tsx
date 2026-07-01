"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // Placeholder: wire to email provider (Klaviyo, Mailchimp, etc.)
    setSubmitted(true);
  }

  return (
    <section className="bg-surface px-5 py-24 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-xl text-center"
      >
        <h2 className="font-display text-3xl text-bone sm:text-4xl">JOIN THE FIRST DROP.</h2>
        <p className="mt-4 font-body text-sm text-smoke">
          Get early access, restock alerts, and production updates before anyone else.
        </p>

        {submitted ? (
          <div className="mt-8 flex items-center justify-center gap-2 font-mono text-sm text-tactical">
            <Check className="h-4 w-4" /> You're on the list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-sm gap-2">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="h-12 flex-1 border border-line bg-void px-4 font-body text-sm text-bone placeholder:text-smoke/60 focus:border-tactical focus:outline-none"
            />
            <Button type="submit">Join</Button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
