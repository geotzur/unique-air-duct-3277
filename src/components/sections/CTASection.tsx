'use client';

import Link from 'next/link';
import { useInView } from 'react-intersection-observer';

export function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ background: '#150a18' }}
      ref={ref}
    >
      {/* Radial glow behind card */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ animation: 'glowBreathe 8s ease-in-out infinite' }}
      >
        <div style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle at 50% 50%, rgba(192,17,210,0.20) 0%, transparent 65%)',
          borderRadius: '50%',
        }}/>
      </div>

      {/* Decorative duct ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.08]">
        <svg width="480" height="480" viewBox="0 0 480 480" fill="none">
          <circle cx="240" cy="240" r="238" stroke="#c011d2" strokeWidth="1.5"/>
          <circle cx="240" cy="240" r="180" stroke="#c011d2" strokeWidth="1.5"/>
        </svg>
      </div>

      {/* Floating card */}
      <div
        className="relative z-10 max-w-3xl mx-auto px-6"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'scale(1)' : 'scale(0.95)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}
      >
        <div
          className="text-center px-6 sm:px-12 py-10 sm:py-16"
          style={{
            background: '#c011d2',
            borderRadius: '20px',
            boxShadow: '0 32px 80px rgba(192,17,210,0.35), 0 0 0 1px rgba(192,17,210,0.30)',
          }}
        >
          {/* Phone */}
          <a
            href="tel:5558472190"
            className="block font-body font-semibold mb-6 hover:opacity-80 transition-opacity"
            style={{ fontSize: 'clamp(20px, 5vw, 28px)', color: '#c18c5b' }}
          >
            (555) 847-2190
          </a>

          {/* Headline */}
          <h2
            className="font-heading font-extrabold text-white tracking-tight mb-2"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
          >
            Ready to Breathe Cleaner Air?
          </h2>
          <p
            className="font-heading font-extrabold"
            style={{ fontSize: 'clamp(24px, 3vw, 40px)', color: '#c18c5b', lineHeight: 1.1, marginBottom: '24px' }}
          >
            Get Your Free Estimate Today
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center font-body font-medium rounded-full px-10 transition-all duration-200"
              style={{
                background: '#ffffff',
                color: '#c011d2',
                height: '56px',
                fontSize: '16px',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#f5f0ff';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#ffffff';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              Get My Free Quote
            </Link>
            <a
              href="tel:5558472190"
              className="inline-flex items-center justify-center font-body font-medium rounded-full px-10 transition-all duration-200 text-white"
              style={{
                border: '2px solid #ffffff',
                height: '56px',
                fontSize: '16px',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              Call Now
            </a>
          </div>

          {/* Subtext */}
          <p
            className="font-body mt-6"
            style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}
          >
            No obligation · Free estimates · Same-week availability
          </p>
        </div>
      </div>
    </section>
  );
}
