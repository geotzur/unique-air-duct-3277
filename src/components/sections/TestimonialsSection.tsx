'use client';

import { useInView } from 'react-intersection-observer';
import { testimonials } from '@/lib/data';

export function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      className="py-24"
      style={{ background: '#f5f0ff' }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading - centered */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div style={{ width: 40, height: 1, background: 'rgba(193,140,91,0.6)' }}/>
            <span className="section-label">What Clients Say</span>
            <div style={{ width: 40, height: 1, background: 'rgba(193,140,91,0.6)' }}/>
          </div>
          <h2
            className="font-heading font-extrabold tracking-tight text-text-primary"
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out',
            }}
          >
            Trusted by Southern California Families
          </h2>
        </div>

        {/* Masonry columns */}
        <div style={{ columnGap: '20px' }} className="masonry-grid columns-1 sm:columns-2 lg:columns-3">
          {testimonials.map((t, i) => {
            const col = i % 3;
            const delay = col * 120 + Math.floor(i / 3) * 80;
            return (
              <TestimonialCard key={i} t={t} inView={inView} delay={delay}/>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, inView, delay }: {
  t: typeof testimonials[0];
  inView: boolean;
  delay: number;
}) {
  const initials = t.author.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <div
      className="group bg-white border border-border p-5 sm:p-7 break-inside-avoid mb-5 transition-colors duration-200"
      style={{
        borderRadius: 0,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(8px)',
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '#c011d2';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '#e8d5f0';
      }}
    >
      {/* Quotation mark */}
      <div
        className="font-heading font-extrabold leading-none group-hover:opacity-40 transition-opacity duration-200"
        style={{ fontSize: '64px', color: '#c011d2', opacity: 0.2, lineHeight: 0.7, marginBottom: '12px' }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      {/* Quote */}
      <p
        className="font-body text-text-primary italic leading-relaxed mb-4"
        style={{ fontSize: '15px' }}
      >
        {t.text}
      </p>

      {/* Divider */}
      <div className="w-full h-px bg-border mb-4"/>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center rounded-full flex-shrink-0"
          style={{ width: '40px', height: '40px', background: '#8a0c96' }}
        >
          <span className="font-heading font-semibold text-white text-sm">{initials}</span>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-heading font-semibold text-text-primary text-sm">{t.author}</span>
            <span style={{ color: '#c18c5b' }}>·</span>
            <span className="font-body text-text-secondary text-xs">{t.location}</span>
          </div>
          {/* Stars */}
          <div className="flex gap-0.5 mt-1">
            {Array.from({ length: t.rating }).map((_, i) => (
              <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#c18c5b" stroke="#c18c5b" strokeWidth="1">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
