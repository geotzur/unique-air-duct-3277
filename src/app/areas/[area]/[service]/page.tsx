import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { areas, services } from '@/lib/data';
import { getServiceImage, getAreaImage } from '@/lib/images';
import { CTASection } from '@/components/sections/CTASection';
import { ServiceJsonLd, FAQJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';

export async function generateStaticParams() {
  const params: { area: string; service: string }[] = [];
  for (const area of areas) {
    for (const service of services) {
      params.push({ area: area.slug, service: service.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: { area: string; service: string } }): Promise<Metadata> {
  const area = areas.find((a) => a.slug === params.area);
  const service = services.find((s) => s.slug === params.service);
  if (!area || !service) return {};
  return {
    title: `${service.name} in ${area.name}, Los Angeles, CA | Unique Air Duct`,
    description: `Professional ${service.name.toLowerCase()} in ${area.name}, California. NADCA-certified technicians, flat-rate pricing, same-week scheduling. ${service.short_description.slice(0, 100)}`,
    keywords: [
      `${service.name} ${area.name}`,
      `${service.name} ${area.name} CA`,
      `air duct cleaning ${area.name}`,
      `HVAC cleaning ${area.name}`,
      `${area.name} CA duct cleaning`,
      'NADCA certified air duct cleaning',
    ],
    alternates: { canonical: `https://uniqueairduct.com/areas/${area.slug}/${service.slug}/` },
    openGraph: {
      title: `${service.name} in ${area.name}, CA | Unique Air Duct`,
      description: `Professional ${service.name.toLowerCase()} in ${area.name}, California. NADCA-certified, flat-rate pricing.`,
      type: 'website',
    },
  };
}

export default function AreaServicePage({ params }: { params: { area: string; service: string } }) {
  const area = areas.find((a) => a.slug === params.area);
  const service = services.find((s) => s.slug === params.service);
  if (!area || !service) notFound();

  const serviceImg = getServiceImage(service.slug);
  const areaImg = getAreaImage(area.slug);
  const heroImg = serviceImg || areaImg;

  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.short_description}
        areaName={area.name}
        url={`/areas/${area.slug}/${service.slug}/`}
      />
      {service.faq && service.faq.length > 0 && <FAQJsonLd items={service.faq} />}
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Areas', item: '/areas/' },
          { name: area.name, item: `/areas/${area.slug}/` },
          { name: service.name, item: `/areas/${area.slug}/${service.slug}/` },
        ]}
      />

      {/* Hero */}
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">{area.name}, CA</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
          >
            {service.name} in {area.name}
          </h1>
          <p className="font-body text-text-secondary max-w-2xl mb-8" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            {service.short_description} Unique Air Duct serves {area.name} with NADCA-certified technicians and same-week scheduling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center font-body font-medium text-white rounded-full px-8"
              style={{ background: '#c011d2', height: '52px', fontSize: '16px' }}
            >
              Get Free Estimate in {area.name}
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

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {heroImg && (
                <div className="relative aspect-video overflow-hidden mb-8" style={{ borderRadius: 0 }}>
                  <Image src={heroImg} alt={`${service.name} in ${area.name}`} fill className="object-cover" priority/>
                </div>
              )}

              <h2 className="font-heading font-bold text-text-primary mb-4" style={{ fontSize: '28px' }}>
                {service.name} Service in {area.name}, California
              </h2>

              {service.full_description.map((para, i) => (
                <p key={i} className="font-body text-text-secondary mb-5" style={{ fontSize: '17px', lineHeight: 1.8 }}>
                  {para.replace('Southern California', area.name).replace('Los Angeles', area.name)}
                </p>
              ))}

              <div className="mt-8 p-6 border border-border" style={{ background: '#f5f0ff', borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-text-primary mb-3" style={{ fontSize: '20px' }}>
                  About Our {area.name} Service
                </h3>
                <p className="font-body text-text-secondary" style={{ fontSize: '15px', lineHeight: 1.7 }}>
                  {area.description}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-background border border-border p-6" style={{ borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-text-primary mb-4" style={{ fontSize: '18px' }}>Service Includes</h3>
                <ul className="space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c18c5b" strokeWidth="2.5" className="mt-0.5 flex-shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span className="font-body text-text-secondary text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6" style={{ background: '#c011d2', borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-white mb-2" style={{ fontSize: '18px' }}>
                  {area.name} Scheduling
                </h3>
                <p className="font-body text-white/80 text-sm mb-4">Same-week appointments available in {area.name}.</p>
                <Link
                  href="/contact/"
                  className="block text-center font-body font-medium text-primary bg-white rounded-full py-3"
                >
                  Book in {area.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faq && service.faq.length > 0 && (
        <section className="py-16" style={{ background: '#f5f0ff' }}>
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-heading font-bold text-text-primary mb-8" style={{ fontSize: '28px' }}>
              {service.name} FAQs for {area.name} Residents
            </h2>
            <div className="space-y-4">
              {service.faq.map((item, i) => (
                <div key={i} className="bg-white border border-border p-6" style={{ borderRadius: 0 }}>
                  <h3 className="font-heading font-bold text-text-primary mb-2" style={{ fontSize: '17px' }}>{item.question}</h3>
                  <p className="font-body text-text-secondary" style={{ fontSize: '15px', lineHeight: 1.7 }}>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related areas */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading font-bold text-text-primary mb-6" style={{ fontSize: '24px' }}>
            {service.name} in Other Areas
          </h2>
          <div className="flex flex-wrap gap-3">
            {areas.filter((a) => a.slug !== area.slug).map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}/${service.slug}/`}
                className="font-body text-sm text-text-secondary border border-border px-4 py-2 hover:border-primary hover:text-primary transition-colors duration-150"
                style={{ borderRadius: 0 }}
              >
                {service.name} in {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
