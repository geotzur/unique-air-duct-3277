import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CTASection } from '@/components/sections/CTASection';
import { getAboutImage } from '@/lib/images';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: "About Unique Air Duct | Los Angeles's Trusted Air Duct Cleaning Company",
  description:
    "Unique Air Duct has served Southern California since 2012 with NADCA-certified air duct cleaning. Learn about our team, our process, and our commitment to indoor air quality across Los Angeles.",
  alternates: { canonical: 'https://uniqueairduct.com/about/' },
};

const values = [
  { title: 'Your Air Is Our Only Business', description: 'We do not offer plumbing, HVAC installation, or handyman work. Air duct cleaning is the only thing we do, which means every piece of equipment we own and every hour of training our techs complete is focused entirely on making your indoor air cleaner.' },
  { title: 'Proof Over Promises', description: 'Anyone can say their work is thorough. We show you. Before-and-after photographs taken inside your actual ductwork are sent to you within 24 hours of every completed job.' },
  { title: 'California Homes Need California Expertise', description: 'Southern California homes face a specific set of air quality challenges: wildfire smoke infiltration, year-round pollen from drought-tolerant landscaping, coastal humidity, and desert dust. Our technicians are trained on these regional conditions.' },
  { title: 'We Leave Your Home Cleaner Than We Found It', description: 'Every visit ends with a complete floor and vent-cover cleanup. We use floor coverings on all work surfaces, wear shoe covers in every room, and bag all removed debris before walking it out.' },
];

export default function AboutPage() {
  const aboutImg = getAboutImage();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about/' },
        ]}
      />
      {/* Hero */}
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Our Story</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-6"
            style={{ fontSize: 'clamp(36px, 4vw, 64px)', lineHeight: 1.05 }}
          >
            About Unique Air Duct
          </h1>
          <p className="font-body text-text-secondary max-w-2xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            Serving Southern California homeowners and businesses since 2012.
          </p>
        </div>
      </section>

      {/* About content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-body text-text-secondary mb-6" style={{ fontSize: '17px', lineHeight: 1.8 }}>
                Unique Air Duct has served Southern California homeowners and businesses since 2012, cleaning tens of thousands of vents across Los Angeles, the San Fernando Valley, Orange County, and the greater LA metro region. We started because we saw too many families living with poor indoor air quality, not because their homes were dirty, but because their duct systems had never been properly serviced.
              </p>
              <p className="font-body text-text-secondary mb-6" style={{ fontSize: '17px', lineHeight: 1.8 }}>
                Our technicians are NADCA-certified and trained on negative-pressure source-removal equipment that meets EPA air quality guidelines. We carry full liability insurance and all required California contractor licensing, and we never subcontract your job to an uncertified third party.
              </p>
              <p className="font-body text-text-secondary" style={{ fontSize: '17px', lineHeight: 1.8 }}>
                We believe a clean home starts with clean air, and we back that belief with a 100% satisfaction guarantee on every service.
              </p>
            </div>
            <div
              className="relative aspect-video overflow-hidden"
              style={{ borderRadius: 0 }}
            >
              {aboutImg ? (
                <Image src={aboutImg} alt="Unique Air Duct team" fill className="object-cover" loading="lazy"/>
              ) : (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #8a0c96 0%, #c011d2 100%)' }} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row mb-3">
            <div className="section-hairline"/>
            <span className="section-label">Our Values</span>
          </div>
          <h2 className="font-heading font-extrabold tracking-tight text-text-primary mb-12" style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1.1 }}>
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-8 border border-border" style={{ borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-text-primary mb-3" style={{ fontSize: '20px' }}>{v.title}</h3>
                <p className="font-body text-text-secondary" style={{ fontSize: '15px', lineHeight: 1.7 }}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-heading font-bold text-text-primary mb-8" style={{ fontSize: '28px' }}>Our Certifications</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['NADCA Certified', 'EPA Compliant', 'Licensed', 'Insured', 'Bonded'].map((cert) => (
              <span
                key={cert}
                className="font-body font-medium text-sm px-5 py-2.5 rounded-full border"
                style={{ borderColor: '#c011d2', color: '#c011d2', background: 'rgba(192,17,210,0.05)' }}
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
