'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: '#f5f0ff',
        backgroundImage: 'radial-gradient(ellipse at 80% 20%, rgba(192,17,210,0.05) 0%, transparent 60%)',
      }}
    >
      {/* Decorative concentric rings - right side */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 pointer-events-none hidden md:block"
        style={{
          animation: loaded ? 'ringScaleIn 0.8s ease-out forwards' : 'none',
          opacity: 0,
        }}
      >
        <svg width="520" height="520" viewBox="0 0 520 520" fill="none">
          <circle cx="260" cy="260" r="255" stroke="#c011d2" strokeWidth="1.5" opacity="0.12"/>
          <circle cx="260" cy="260" r="195" stroke="#c011d2" strokeWidth="1.5" opacity="0.12"/>
          {/* Circular clipped photo placeholder */}
          <defs>
            <clipPath id="heroCircleClip">
              <circle cx="260" cy="260" r="140"/>
            </clipPath>
          </defs>
          <circle cx="260" cy="260" r="140" fill="rgba(192,17,210,0.08)"/>
          <image
            href="/images/hero.jpg"
            x="120" y="120"
            width="280" height="280"
            clipPath="url(#heroCircleClip)"
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16">
        <div className="w-full md:max-w-[52%] min-w-[280px]">
          {/* Bronze hairline + label */}
          <div
            className="section-label-row"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.4s ease 0.1s',
            }}
          >
            <div className="section-hairline"/>
            <span className="section-label">California&apos;s Air Quality Specialists</span>
          </div>

          {/* Headline */}
          <h1
            className="font-heading font-extrabold tracking-tight"
            style={{
              fontSize: 'clamp(36px, 8vw, 90px)',
              lineHeight: 0.93,
              letterSpacing: '-0.02em',
              color: '#150a18',
              clipPath: loaded ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out 0.1s',
            }}
          >
            Breathe Cleaner Air<br />
            <span style={{ color: '#c011d2' }}>Starting Today</span>
          </h1>

          {/* Subheadline */}
          <p
            className="font-body mt-6 text-text-secondary w-full"
            style={{
              fontSize: 'clamp(15px, 4vw, 18px)',
              maxWidth: '460px',
              lineHeight: 1.6,
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.4s ease 0.4s',
            }}
          >
            Unique Air Duct delivers certified air duct cleaning across Los Angeles and Southern California, removing years of dust, allergens, and buildup so your family breathes easier.
          </p>

          {/* CTA row */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-8"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.4s ease 0.6s, transform 0.4s ease 0.6s',
            }}
          >
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center font-body font-medium text-white rounded-full px-8 transition-colors duration-200"
              style={{
                background: '#c011d2',
                height: '56px',
                fontSize: '16px',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#8a0c96'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#c011d2'; }}
            >
              Get Free Estimate
            </Link>
            <a
              href="tel:5558472190"
              className="inline-flex items-center justify-center font-body font-medium text-text-primary rounded-full px-8 transition-all duration-200"
              style={{
                border: '2px solid #c011d2',
                height: '56px',
                fontSize: '16px',
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#c011d2';
                (e.currentTarget as HTMLElement).style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#150a18';
              }}
            >
              Call Now
            </a>
          </div>

          {/* Trust strip */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.4s ease 0.8s',
            }}
          >
            <TrustItem icon="shield" text="Licensed & Insured"/>
            <span className="hidden sm:block w-px h-4 bg-border"/>
            <TrustItem icon="clock" text="Same-Day Available"/>
            <span className="hidden sm:block w-px h-4 bg-border"/>
            <TrustItem icon="star" text="5-Star Rated"/>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-2 group">
      <span
        className="text-text-secondary group-hover:scale-110 transition-transform duration-150"
        aria-hidden="true"
      >
        {icon === 'shield' && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        )}
        {icon === 'clock' && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
        )}
        {icon === 'star' && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#c18c5b" stroke="#c18c5b" strokeWidth="1">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        )}
      </span>
      <span className="font-body text-sm font-medium text-text-secondary">{text}</span>
    </div>
  );
}
