import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandStory } from "@/components/BrandStory";
import { Lookbook } from "@/components/Lookbook";
import { ProductionStatus } from "@/components/ProductionStatus";
import { Products } from "@/components/Products";
import { EarlyAthletes } from "@/components/EarlyAthletes";
import { Newsletter } from "@/components/Newsletter";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { PreorderFlow } from "@/components/PreorderFlow";

export default function Home() {
  return (
    <main className="pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <BrandStory />
      <Lookbook />
      <ProductionStatus />
      <Products />
      <EarlyAthletes />
      <Newsletter />
      <FAQ />
      <Footer />
      <StickyCTA />
      <PreorderFlow />
    </main>
  );
}
