import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DownloadsSection } from './components/DownloadsSection';
import { DocsFaqSection } from './components/DocsFaqSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0E1011] text-[#F0F1E9]">
        <Navbar />
        <main>
          <HeroStage />
          <FeaturesSection />
          <HowItWorksSection />
          <DownloadsSection />
          <DocsFaqSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
