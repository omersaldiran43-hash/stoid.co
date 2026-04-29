import { TopBanner } from './components/TopBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoSection } from './components/VideoSection';
import { DashboardSection } from './components/DashboardSection';
import { CtaBanner } from './components/CtaBanner';
import { FeaturesList } from './components/FeaturesList';
import { ShowcaseSections } from './components/ShowcaseSections';
import { StatsCtaSection } from './components/StatsCtaSection';
import { AccessSection } from './components/AccessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { BottomCtaSection } from './components/BottomCtaSection';
import { Footer } from './components/Footer';
import { FloatingDiscordButton } from './components/FloatingDiscordButton';

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center overflow-x-hidden selection:bg-white/30 selection:text-white pb-0">
      <TopBanner />
      <Navbar />
      <Hero />
      <VideoSection />
      <DashboardSection />
      <CtaBanner />
      <FeaturesList />
      <StatsCtaSection />
      <AccessSection />
      <ShowcaseSections />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <BottomCtaSection />
      <Footer />
      <FloatingDiscordButton />
    </main>
  );
}
