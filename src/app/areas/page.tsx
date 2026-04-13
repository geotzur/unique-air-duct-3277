import type { Metadata } from 'next';
import Link from 'next/link';
import { areas, services } from '@/lib/data';
import { CTASection } from '@/components/sections/CTASection';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Areas We Serve | Unique Air Duct Los Angeles & Southern California',
  description:
    'Unique Air Duct serves Los Angeles, San Fernando Valley, Pasadena, Long Beach, Glendale, Torrance, Santa Monica, Irvine, and all of Southern California with NADCA-certified duct cleaning.',
  alternates: { canonical: 'https://uniqueairduct.com/areas/' },
};

export default function AreasPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Areas', item: '/areas/' },
        ]}
      />
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Where We Work</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(36px, 4vw, 64px)', lineHeight: 1.05 }}
          >
            Service Areas
          </h1>
          <p className="font-body text-text-secondary max-w-2xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            Unique Air Duct serves homeowners and businesses throughout Los Angeles County, Orange County, and the greater Southern California region.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}/`}
                className="group block border border-border p-6 hover:border-primary transition-colors duration-200"
                style={{ borderRadius: 0 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <h2 className="font-heading font-bold text-text-primary group-hover:text-primary transition-colors" style={{ fontSize: '22px' }}>
                    {area.name}
                  </h2>
                </div>
                <p className="font-body text-text-secondary text-sm mb-4" style={{ lineHeight: 1.6 }}>
                  {area.description}
                </p>
                <ul className="space-y-1">
                  {area.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c18c5b" strokeWidth="2.5" className="mt-0.5 flex-shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span className="font-body text-text-secondary" style={{ fontSize: '13px' }}>{h}</span>
                    </li>
                  ))}
                </ul>
                <span className="inline-block mt-4 font-body text-sm font-medium" style={{ color: '#c011d2' }}>
                  View {area.name} services &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
