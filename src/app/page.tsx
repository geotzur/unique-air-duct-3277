import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { BeforeAfterSection } from '@/components/sections/BeforeAfterSection';
import { ProcessStepsSection } from '@/components/sections/ProcessStepsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { AreasSection } from '@/components/sections/AreasSection';
import { CTASection } from '@/components/sections/CTASection';
import { LocalBusinessJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Unique Air Duct | Air Duct Cleaning Los Angeles, CA | Free Estimates',
  description:
    'Unique Air Duct delivers NADCA-certified air duct cleaning, dryer vent cleaning, mold remediation, and indoor air quality testing across Los Angeles and Southern California. Same-week scheduling, flat-rate pricing, 100% satisfaction guaranteed.',
  alternates: { canonical: 'https://uniqueairduct.com/' },
};

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <BreadcrumbJsonLd items={[{ name: 'Home', item: '/' }]} />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <BeforeAfterSection />
      <ProcessStepsSection />
      <TestimonialsSection />
      <FAQSection />
      <AreasSection />
      <CTASection />
    </>
  );
}
