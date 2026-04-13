'use client';

import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { areas } from '@/lib/data';

export function AreasSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Service Areas</span>
          </div>
          <h2
            className="font-heading font-extrabold tracking-tight text-text-primary"
            style={{
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out',
            }}
          >
            Serving Southern California
          </h2>
        </div>

        {/* Hover-fill grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2px]">
          {areas.map((area, i) => {
            const row = Math.floor(i / 4);
            const col = i % 4;
            const delay = row * 80 + col * 40;
            return (
              <AreaCard key={area.slug} area={area} inView={inView} delay={delay}/>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AreaCard({ area, inView, delay }: {
  area: typeof areas[0];
  inView: boolean;
  delay: number;
}) {
  return (
    <Link
      href={`/areas/${area.slug}/`}
      className="group block relative border transition-all duration-[180ms] ease-out"
      style={{
        minHeight: '96px',
        borderColor: '#e8d5f0',
        borderBottomWidth: '2px',
        borderBottomColor: 'transparent',
        opacity: inView ? 1 : 0,
        transform: inView ? 'scale(1)' : 'scale(0.97)',
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = '#c011d2';
        el.style.borderBottomColor = '#c18c5b';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = '#ffffff';
        el.style.borderBottomColor = 'transparent';
      }}
    >
      <div className="p-5">
        <div className="flex items-center gap-2 mb-1">
          <svg
            className="group-hover:[&]:stroke-white transition-colors duration-[180ms]"
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="2"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span
            className="font-heading font-bold text-text-primary group-hover:text-white transition-colors duration-[180ms]"
            style={{ fontSize: '20px' }}
          >
            {area.name}
          </span>
        </div>
        <span
          className="font-body text-text-secondary group-hover:text-white/80 text-xs transition-all duration-150"
          style={{ fontSize: '12px', display: 'block', marginTop: '4px' }}
        >
          Air duct cleaning available
        </span>
      </div>
    </Link>
  );
}
