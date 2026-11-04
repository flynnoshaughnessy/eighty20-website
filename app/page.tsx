import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/landing/Hero";
import { WhoWeWorkWith } from "@/components/landing/WhoWeWorkWith";
import { Approach } from "@/components/landing/Approach";
import { WhyUs } from "@/components/landing/WhyUs";
import { Proof } from "@/components/landing/Proof";
import { ClosingCta } from "@/components/landing/ClosingCta";

export default function HomePage() {
  return (
    <>
      <Nav overHero />
      <main id="main">
        <Hero />
        <WhoWeWorkWith />
        <Approach />
        <WhyUs />
        <Proof />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
