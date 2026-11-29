import { ArrowRight } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import HeroSection from '../components/sections/HeroSection';
import IntroSection from '../components/sections/IntroSection';
import FeaturedProjectSpotlight from '../components/projects/FeaturedProjectSpotlight';
import SkillsSection from '../components/sections/SkillsSection';
import HomeOverviewBriefs from '../components/sections/HomeOverviewBriefs';
import GitHubSection from '../components/sections/GitHubSection';
import ContactCtaSection from '../components/sections/ContactCtaSection';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { flagshipProjects } from '../data/projects';
import { personal } from '../data/personal';

export default function Home() {
  const fitTrack = flagshipProjects.find((p) => p.id === 'fittrack-pro');
  const crewWeave = flagshipProjects.find((p) => p.id === 'crewweave');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personal.fullName,
    jobTitle: personal.title,
    ...(personal.siteUrl ? { url: personal.siteUrl } : {}),
    image: personal.siteUrl ? `${personal.siteUrl}${personal.profileImage}` : personal.profileImage,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressCountry: 'IN',
    },
    email: personal.email,
    knowsAbout: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'REST APIs'],
    sameAs: [personal.github, personal.linkedin],
  };

  return (
    <>
      <SeoHead
        title="SANGEET.DEV | Full Stack Developer | MERN Stack"
        description="Portfolio of Sangeet, a Full Stack Developer building modern web applications using React, Node.js, Express.js and MongoDB. Explore projects, skills and experience."
        structuredData={structuredData}
      />

      <HeroSection />
      <IntroSection />

      <section className="py-16 sm:py-24 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Flagship Work"
            title="Featured Full-Stack Applications"
            description="End-to-end MERN applications engineered from database schema and REST/Socket.IO backends to responsive React interfaces."
            action={
              <Button to="/projects" variant="secondary" size="md">
                View All Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="space-y-10">
            {crewWeave && <FeaturedProjectSpotlight project={crewWeave} />}
            {fitTrack && <FeaturedProjectSpotlight project={fitTrack} reversed />}
          </div>
        </div>
      </section>

      <SkillsSection />
      <HomeOverviewBriefs />
      <GitHubSection />
      <ContactCtaSection />
    </>
  );
}
