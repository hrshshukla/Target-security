import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { SecuritySolutions } from '@/components/SecuritySolutions';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Industries } from '@/components/Industries';
import { SecurityProcess } from '@/components/SecurityProcess';
import { TeamInAction } from '@/components/TeamInAction';
import { Branches } from '@/components/Branches';
import { OurOffice } from '@/components/OurOffice';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <TeamInAction />
      <Stats />
      <SecuritySolutions />
      <WhyChooseUs />
      <Industries />
      <SecurityProcess />
      <Branches />
      <OurOffice />
      <CTASection />
      <Footer />
    </main>
  );
}
