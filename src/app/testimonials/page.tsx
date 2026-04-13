import type { Metadata } from 'next';
import { testimonials } from '@/lib/data';
import { CTASection } from '@/components/sections/CTASection';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Customer Reviews | Unique Air Duct Los Angeles, CA',
  description:
    'Read verified customer reviews for Unique Air Duct across Los Angeles and Southern California. 4.9-star rated, NADCA-certified air duct cleaning service.',
  alternates: { canonical: 'https://uniqueairduct.com/testimonials/' },
};

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Reviews', item: '/testimonials/' },
        ]}
      />
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Customer Reviews</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(36px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            What Our Clients Say
          </h1>
          <div className="flex items-center gap-2">
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#c18c5b" stroke="#c18c5b" strokeWidth="1">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ))}
            <span className="font-body text-text-secondary ml-2">4.9 · 200+ verified reviews</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ columnGap: '20px' }} className="masonry-grid columns-1 sm:columns-2 lg:columns-3">
            {[...testimonials, ...testimonials].map((t, i) => {
              const initials = t.author.split(' ').map((n: string) => n[0]).join('').slice(0, 2);
              return (
                <div
                  key={i}
                  className="break-inside-avoid mb-5 bg-white border border-border p-7"
                  style={{ borderRadius: 0 }}
                >
                  <div
                    className="font-heading font-extrabold"
                    style={{ fontSize: '64px', color: '#c011d2', opacity: 0.2, lineHeight: 0.7, marginBottom: '12px' }}
                  >
                    &ldquo;
                  </div>
                  <p className="font-body text-text-primary italic leading-relaxed mb-4" style={{ fontSize: '15px' }}>
                    {t.text}
                  </p>
                  <div className="w-full h-px bg-border mb-4"/>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center justify-center rounded-full flex-shrink-0"
                      style={{ width: '40px', height: '40px', background: '#8a0c96' }}
                    >
                      <span className="font-heading font-semibold text-white text-sm">{initials}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-semibold text-text-primary text-sm">{t.author}</span>
                        <span style={{ color: '#c18c5b' }}>·</span>
                        <span className="font-body text-text-secondary text-xs">{t.location}</span>
                      </div>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="#c18c5b" stroke="#c18c5b" strokeWidth="1">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
