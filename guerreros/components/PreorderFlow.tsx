"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldCheck, Loader2 } from "lucide-react";
import { usePreorder } from "@/lib/preorder-context";
import { PRODUCTS, PROMO_CODES, Product, Size, SITE } from "@/lib/config";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SizeSelector } from "@/components/SizeSelector";
import { ReferFriend } from "@/components/ReferFriend";

type Step = "welcome" | "select" | "checkout" | "success";

export function PreorderFlow() {
  const { isOpen, product, close } = usePreorder();
  const [step, setStep] = useState<Step>("welcome");
  const [chosen, setChosen] = useState<Product | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState<number | null>(null);
  const [promoError, setPromoError] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("00034");

  useEffect(() => {
    if (isOpen) {
      setStep("welcome");
      setChosen(product);
      setSize(null);
      setPromo("");
      setPromoApplied(null);
      setPromoError(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, product]);

  const subtotal = chosen?.price ?? 0;
  const discount = promoApplied ? Math.round((subtotal * promoApplied) / 100) : 0;
  const total = subtotal - discount;

  function applyPromo() {
    const code = promo.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPromoApplied(PROMO_CODES[code]);
      setPromoError(false);
    } else {
      setPromoApplied(null);
      setPromoError(true);
    }
  }

  function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    // Placeholder for Stripe/PayPal/Apple Pay/Google Pay integration.
    setTimeout(() => {
      setOrderNumber(String(Math.floor(Math.random() * 900) + 100).padStart(5, "0"));
      setIsSubmitting(false);
      setStep("success");
    }, 1200);
  }

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preorder-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-stretch justify-center bg-void/98 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={close}
          aria-label="Close preorder"
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center border border-line text-bone transition-colors hover:border-tactical hover:text-tactical sm:right-8 sm:top-8"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto flex w-full max-w-2xl flex-col justify-center overflow-y-auto px-5 py-24 sm:px-8">
          <AnimatePresence mode="wait">
            {step === "welcome" && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="eyebrow mb-6">Access Granted</p>
                <h2 className="font-display text-4xl leading-tight text-bone sm:text-6xl">
                  WELCOME TO
                  <br />
                  {SITE.brand}.
                </h2>
                <p className="mx-auto mt-6 max-w-sm font-body text-sm text-smoke sm:text-base">
                  Only a few people will wear the first drop. Choose your weapon.
                </p>
                <Button size="lg" className="mt-10" onClick={() => setStep("select")}>
                  Continue
                </Button>
              </motion.div>
            )}

            {step === "select" && (
              <motion.div
                key="select"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
              >
                <p className="eyebrow mb-3 text-center">Step 1 / Choose Your Weapon</p>
                <h2 className="mb-8 text-center font-display text-3xl text-bone sm:text-4xl">
                  SELECT YOUR PIECE
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setChosen(p)}
                      className={cn(
                        "flex flex-col gap-1 border p-4 text-left transition-colors",
                        chosen?.id === p.id
                          ? "border-tactical bg-surface"
                          : "border-line hover:border-bone"
                      )}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest2 text-tactical">
                        {p.codename}
                      </span>
                      <span className="font-display text-lg text-bone">{p.name}</span>
                      <span className="font-mono text-xs text-smoke">
                        {formatPrice(p.price)}
                      </span>
                    </button>
                  ))}
                </div>

                {chosen && (
                  <div className="mt-8">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                      Size
                    </p>
                    <SizeSelector sizes={chosen.sizes} value={size} onChange={setSize} />
                  </div>
                )}

                <div className="mt-10 flex justify-center">
                  <Button
                    size="lg"
                    disabled={!chosen || !size}
                    onClick={() => setStep("checkout")}
                  >
                    Continue to Checkout
                  </Button>
                </div>
              </motion.div>
            )}

            {step === "checkout" && chosen && (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
              >
                <p className="eyebrow mb-3 text-center">Step 2 / Secure Your Unit</p>
                <h2 className="mb-8 text-center font-display text-3xl text-bone sm:text-4xl">
                  CHECKOUT
                </h2>

                <form onSubmit={submitOrder} className="space-y-6">
                  <div className="border border-line bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display text-base text-bone">{chosen.name}</p>
                        <p className="font-mono text-xs text-smoke">Size {size}</p>
                      </div>
                      <p className="font-mono text-sm text-bone">{formatPrice(subtotal)}</p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-12 w-full border border-line bg-void px-4 font-body text-sm text-bone placeholder:text-smoke/60 focus:border-tactical focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promo}
                        onChange={(e) => {
                          setPromo(e.target.value);
                          setPromoError(false);
                        }}
                        placeholder="WARPATH"
                        className="h-12 flex-1 border border-line bg-void px-4 font-mono text-sm uppercase text-bone placeholder:text-smoke/60 focus:border-tactical focus:outline-none"
                      />
                      <Button type="button" variant="outline" onClick={applyPromo}>
                        Apply
                      </Button>
                    </div>
                    {promoApplied && (
                      <p className="mt-2 font-mono text-xs text-tactical">
                        ✓ Discount Applied — {promoApplied}% off
                      </p>
                    )}
                    {promoError && (
                      <p className="mt-2 font-mono text-xs text-blood">Invalid code</p>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-line pt-4 font-mono text-sm">
                    <div className="flex justify-between text-smoke">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-tactical">
                        <span>Discount</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base text-bone">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-widest2 text-smoke">
                      Payment
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {["Stripe", "Apple Pay", "Google Pay", "PayPal"].map((method) => (
                        <div
                          key={method}
                          className="flex h-11 items-center justify-center border border-line font-mono text-[11px] uppercase tracking-wide text-smoke"
                        >
                          {method}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Processing
                      </>
                    ) : (
                      `Confirm Preorder — ${formatPrice(total)}`
                    )}
                  </Button>
                </form>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-tactical text-tactical"
                >
                  <ShieldCheck className="h-8 w-8" strokeWidth={1.5} />
                </motion.div>
                <p className="eyebrow mb-4">Mission Accepted</p>
                <h2 className="font-display text-4xl leading-tight text-bone sm:text-5xl">
                  WELCOME TO
                  <br />
                  {SITE.brand}.
                </h2>
                <p className="mt-6 font-mono text-sm text-smoke">
                  Order #{orderNumber}
                </p>
                <p className="mx-auto mt-4 max-w-sm font-body text-sm text-smoke">
                  Confirmation sent to {email || "your inbox"}. You'll get production updates
                  as we hit each milestone.
                </p>

                <div className="mt-14 border-t border-line pt-10">
                  <ReferFriend />
                </div>

                <Button variant="ghost" className="mt-10" onClick={close}>
                  Back to site
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
