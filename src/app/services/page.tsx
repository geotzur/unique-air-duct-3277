import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { services } from '@/lib/data';
import { getServiceImage } from '@/lib/images';
import { CTASection } from '@/components/sections/CTASection';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Services Los Angeles, CA | Unique Air Duct',
  description:
    'All air duct cleaning services from Unique Air Duct in Los Angeles: residential and commercial duct cleaning, dryer vent cleaning, mold remediation, HVAC coil cleaning, and more. NADCA-certified.',
  alternates: { canonical: 'https://uniqueairduct.com/services/' },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Services', item: '/services/' },
        ]}
      />
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Our Services</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(36px, 4vw, 64px)', lineHeight: 1.05 }}
          >
            Air Quality Services
          </h1>
          <p className="font-body text-text-secondary max-w-2xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            NADCA-certified air duct cleaning and indoor air quality services for Los Angeles and Southern California homes and businesses.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const img = getServiceImage(service.slug);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="group block border border-border hover:border-primary transition-colors duration-200"
                  style={{ borderRadius: 0 }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    {img ? (
                      <Image src={img} alt={service.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
                    ) : (
                      <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #8a0c96 0%, #c011d2 100%)' }}/>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="font-heading font-bold text-text-primary mb-2" style={{ fontSize: '20px' }}>{service.name}</h2>
                    <p className="font-body text-text-secondary text-sm line-clamp-3" style={{ lineHeight: 1.6 }}>{service.short_description}</p>
                    <span className="inline-block mt-4 font-body text-sm font-medium" style={{ color: '#c011d2' }}>Learn more &rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
