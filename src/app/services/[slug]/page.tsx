import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services, areas } from '@/lib/data';
import { getServiceImage } from '@/lib/images';
import { CTASection } from '@/components/sections/CTASection';
import { ServiceJsonLd, FAQJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: `${service.name} in Los Angeles, CA | Unique Air Duct`,
    description: `${service.short_description} NADCA-certified technicians, flat-rate pricing, same-week scheduling across Los Angeles and Southern California.`,
    keywords: [
      `${service.name} Los Angeles`,
      `${service.name} California`,
      `${service.name} near me`,
      'NADCA certified duct cleaning',
      'air duct cleaning Los Angeles',
      'Los Angeles HVAC cleaning',
    ],
    alternates: { canonical: `https://uniqueairduct.com/services/${service.slug}/` },
    openGraph: {
      title: `${service.name} in Los Angeles, CA | Unique Air Duct`,
      description: service.short_description,
      type: 'website',
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const img = getServiceImage(service.slug);

  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.short_description}
        url={`/services/${service.slug}/`}
      />
      {service.faq && service.faq.length > 0 && <FAQJsonLd items={service.faq} />}
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Services', item: '/services/' },
          { name: service.name, item: `/services/${service.slug}/` },
        ]}
      />

      {/* Hero */}
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Our Services</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            {service.name}
          </h1>
          <p className="font-body text-text-secondary max-w-2xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            {service.short_description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center font-body font-medium text-white rounded-full px-8"
              style={{ background: '#c011d2', height: '52px', fontSize: '16px' }}
            >
              Get Free Estimate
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
            {/* Main content */}
            <div className="lg:col-span-2">
              {img && (
                <div className="relative aspect-video overflow-hidden mb-8" style={{ borderRadius: 0 }}>
                  <Image src={img} alt={service.name} fill className="object-cover" priority/>
                </div>
              )}
              {service.full_description.map((para, i) => (
                <p key={i} className="font-body text-text-secondary mb-5" style={{ fontSize: '17px', lineHeight: 1.8 }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Features */}
              <div className="bg-background border border-border p-6" style={{ borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-text-primary mb-4" style={{ fontSize: '18px' }}>What&apos;s Included</h3>
                <ul className="space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c18c5b" strokeWidth="2.5" className="mt-0.5 flex-shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span className="font-body text-text-secondary text-sm" style={{ lineHeight: 1.5 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA card */}
              <div className="p-6" style={{ background: '#c011d2', borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-white mb-2" style={{ fontSize: '18px' }}>Ready to Get Started?</h3>
                <p className="font-body text-white/80 text-sm mb-4">Same-week scheduling available throughout Southern California.</p>
                <Link
                  href="/contact/"
                  className="block text-center font-body font-medium text-primary bg-white rounded-full py-3"
                >
                  Get Free Quote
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
            <h2 className="font-heading font-bold text-text-primary mb-8" style={{ fontSize: '32px' }}>
              Frequently Asked Questions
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
          <h2 className="font-heading font-bold text-text-primary mb-8" style={{ fontSize: '28px' }}>
            {service.name} in Southern California
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}/${service.slug}/`}
                className="block p-4 border border-border hover:border-primary hover:bg-background text-center transition-colors duration-150"
                style={{ borderRadius: 0 }}
              >
                <span className="font-body text-text-secondary text-sm hover:text-text-primary">{area.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
