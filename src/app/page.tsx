import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyBilly from "@/components/WhyBilly";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services limit={4} />
      <HowItWorks />
      <WhyBilly />
      <FinalCTA />
    </main>
  );
}
