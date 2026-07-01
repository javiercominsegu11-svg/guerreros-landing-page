# +GUERREROS — Preorder Landing Page

Premium, mobile-first preorder page for the +GUERREROS first collection. Built with
Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Everything editable lives in one file

Open `lib/config.ts`. This is the single admin surface for the whole site:

- `LAUNCH_DATE` — drives the countdown everywhere it appears
- `RESERVED_UNITS` / `TOTAL_UNITS` — the "87 / 200 units reserved" counter and progress bar
- `PRODUCTION_STATUS` — the Design → Samples → Manufacturing → Shipping tracker
  (`status` is `"done" | "active" | "pending"`)
- `PROMO_CODES` — code → percentage discount, checked live in the preorder checkout
- `PRODUCTS` — the three-shirt collection: name, codename, description, image, price,
  compare-at price, and available sizes
- `LOOKBOOK_IMAGES` — the gallery section
- `EARLY_ATHLETES` — the social proof roster placeholders
- `FAQ_ITEMS` — the FAQ accordion content

Change any of these values and the site updates everywhere it's referenced — no need to
touch component code.

## Project structure

```
app/
  layout.tsx        Root layout, metadata/SEO, fonts
  page.tsx           Composes every section
  globals.css        Design tokens, grain texture, base styles
components/
  Hero.tsx            Cinematic hero + countdown + CTA
  BrandStory.tsx       "Not made for everyone" philosophy section
  Lookbook.tsx          Lifestyle image gallery
  ProductionStatus.tsx  Editable production tracker
  Products.tsx          Product grid + limited-units progress bar
  ProductCard.tsx        Single product card w/ size selector
  SizeSelector.tsx        Reusable XS–XL selector
  PreorderFlow.tsx       The full preorder experience (see below)
  ReferFriend.tsx          Post-purchase referral widget
  Newsletter.tsx            "Join the First Drop" signup
  EarlyAthletes.tsx          Social proof section
  FAQ.tsx                     Accordion
  Navbar.tsx / Footer.tsx / StickyCTA.tsx   Chrome
  ui/button.tsx                 Shared button primitive
lib/
  config.ts             Admin-editable content & business data
  preorder-context.tsx    Global state for opening/closing the preorder modal
  utils.ts                  cn() + price formatting helpers
```

## The preorder experience

Rather than a standard checkout, pressing "Preorder Now" opens a full-screen sequence
(`components/PreorderFlow.tsx`):

1. **Welcome** — "WELCOME TO +GUERREROS. Only a few people will wear the first drop."
2. **Choose your weapon** — pick a product + size
3. **Checkout** — email, promo code (validated against `PROMO_CODES`), live total,
   and payment method placeholders for Stripe / Apple Pay / Google Pay / PayPal
4. **Mission Accepted** — order confirmation with a generated order number, followed
   by the refer-a-friend widget

## Connecting real payments

The checkout form in `PreorderFlow.tsx` currently simulates submission with a timeout.
To go live:

1. Add a `/app/api/checkout/route.ts` route handler that creates a Stripe Checkout
   Session (or PaymentIntent) server-side using your secret key from environment
   variables — never expose it client-side.
2. Replace the `setTimeout` block in `submitOrder()` with a `fetch("/api/checkout", ...)`
   call, redirecting to the returned Stripe session URL (or confirming an Apple
   Pay / Google Pay / PayPal payment sheet).
3. On success, redirect back to the site with a session/order ID and use it in place
   of the randomly generated order number.

## Notes

- All imagery currently points to royalty-free Unsplash placeholders — swap the URLs
  in `lib/config.ts` and `Hero.tsx` for real campaign photography before launch.
- The newsletter form (`Newsletter.tsx`) and referral link (`ReferFriend.tsx`) are UI-only
  and ready to be wired to an ESP (Klaviyo/Mailchimp) and a referral backend.
- Reduced-motion preferences are respected globally via `globals.css`.
