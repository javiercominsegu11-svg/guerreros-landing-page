import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PreorderProvider } from "@/lib/preorder-context";

export const metadata: Metadata = {
  metadataBase: new URL("https://guerreros.com"),
  title: "+GUERREROS — Only For The Hard To Kill",
  description:
    "The first +GUERREROS collection. A capped-run streetwear drop built for fighters, not for everyone. Preorder now — limited to 200 units.",
  keywords: [
    "GUERREROS",
    "combat streetwear",
    "MMA apparel",
    "boxing streetwear",
    "premium streetwear preorder",
  ],
  openGraph: {
    title: "+GUERREROS — Only For The Hard To Kill",
    description:
      "A capped-run first collection built for fighters. Preorder now — limited to 200 units.",
    url: "https://guerreros.com",
    siteName: "+GUERREROS",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "+GUERREROS — Only For The Hard To Kill",
    description: "A capped-run first collection built for fighters. Preorder now.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        <PreorderProvider>{children}</PreorderProvider>
      </body>
    </html>
  );
}
