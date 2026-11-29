import { HeroSection }             from '../components/HeroSection';
import { DomainsMarquee }          from '../components/DomainsMarquee';
import { NumbersSection }          from '../components/NumbersSection';
import { FocusAreasSection }       from '../components/FocusAreasSection';
import { FeaturedProjectsSection } from '../components/FeaturedProjectsSection';
import { ResearchSection }         from '../components/ResearchSection';
import { JourneySection }          from '../components/JourneySection';
import { SkillsSection }           from '../components/SkillsSection';
import { ContactSection }          from '../components/ContactSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <DomainsMarquee />
      <NumbersSection />
      <FocusAreasSection />
      <FeaturedProjectsSection />
      <ResearchSection />
      <JourneySection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
