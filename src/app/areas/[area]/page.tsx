import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { areas, services } from '@/lib/data';
import { getAreaImage } from '@/lib/images';
import { CTASection } from '@/components/sections/CTASection';
import { LocalBusinessJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';

export async function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: { params: { area: string } }): Promise<Metadata> {
  const area = areas.find((a) => a.slug === params.area);
  if (!area) return {};
  return {
    title: `Air Duct Cleaning in ${area.name}, CA | Unique Air Duct`,
    description: `Professional NADCA-certified air duct cleaning in ${area.name}, California. ${area.description.slice(0, 130)} Same-week scheduling, flat-rate pricing.`,
    keywords: [
      `air duct cleaning ${area.name}`,
      `air duct cleaning ${area.name} CA`,
      `HVAC cleaning ${area.name}`,
      `duct cleaning near ${area.name}`,
      `${area.name} air quality service`,
      `air duct cleaning Los Angeles`,
    ],
    alternates: { canonical: `https://uniqueairduct.com/areas/${area.slug}/` },
    openGraph: {
      title: `Air Duct Cleaning in ${area.name}, CA | Unique Air Duct`,
      description: area.description,
      type: 'website',
    },
  };
}

export default function AreaPage({ params }: { params: { area: string } }) {
  const area = areas.find((a) => a.slug === params.area);
  if (!area) notFound();

  const img = getAreaImage(area.slug);

  return (
    <>
      <LocalBusinessJsonLd areaName={area.name} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Areas', item: '/areas/' },
          { name: area.name, item: `/areas/${area.slug}/` },
        ]}
      />

      {/* Hero */}
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Service Area</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            Air Duct Cleaning in {area.name}, CA
          </h1>
          <p className="font-body text-text-secondary max-w-2xl mb-8" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            {area.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center font-body font-medium text-white rounded-full px-8"
              style={{ background: '#c011d2', height: '52px', fontSize: '16px' }}
            >
              Schedule in {area.name}
            </Link>
            <a
              href="tel:5558472190"
              className="inline-flex items-center justify-center font-body font-medium text-text-primary rounded-full px-8"
              style={{ border: '2px solid #c011d2', height: '52px', fontSize: '16px' }}
            >
              Call (555) 847-2190
            </a>
          </div>
        </div>
      </section>

      {/* Why us in this area */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-text-primary mb-4" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                Why {area.name} Residents Choose Unique Air Duct
              </h2>
              <ul className="space-y-4 mb-6">
                {area.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c18c5b" strokeWidth="2.5" className="mt-0.5 flex-shrink-0">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span className="font-body text-text-secondary" style={{ fontSize: '16px', lineHeight: 1.6 }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-video overflow-hidden" style={{ borderRadius: 0 }}>
              {img ? (
                <Image src={img} alt={`Air duct cleaning in ${area.name}`} fill className="object-cover" loading="lazy"/>
              ) : (
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #8a0c96 0%, #c011d2 100%)' }}/>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services in this area */}
      <section className="py-16" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading font-bold text-text-primary mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Services Available in {area.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/areas/${area.slug}/${service.slug}/`}
                className="group flex items-start gap-4 p-5 bg-white border border-border hover:border-primary transition-colors duration-150"
                style={{ borderRadius: 0 }}
              >
                <div>
                  <h3 className="font-heading font-bold text-text-primary mb-1 group-hover:text-primary transition-colors" style={{ fontSize: '16px' }}>
                    {service.name} in {area.name}
                  </h3>
                  <p className="font-body text-text-secondary text-sm line-clamp-2" style={{ lineHeight: 1.5 }}>
                    {service.short_description}
                  </p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="2" className="mt-0.5 flex-shrink-0 ml-auto">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
