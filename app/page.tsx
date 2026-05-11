import Nav from "@/app/components/Nav";
import Hero from "@/app/components/Hero";
import SocialProof from "@/app/components/SocialProof";
import StatsStrip from "@/app/components/StatsStrip";
import FeaturesGrid from "@/app/components/FeaturesGrid";
import HowItWorks from "@/app/components/HowItWorks";
import Testimonials from "@/app/components/Testimonials";
import CtaStrip from "@/app/components/CtaStrip";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Nav />
      <Hero />
      <SocialProof />
      <StatsStrip />
      <FeaturesGrid />
      <HowItWorks />
      <Testimonials />
      <CtaStrip />
      <Footer />
    </main>
  );
}