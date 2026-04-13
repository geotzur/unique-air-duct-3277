'use client';

import { useInView } from 'react-intersection-observer';

const comparisons = [
  { them: 'Partial duct cleaning — surface only', us: 'Full negative-pressure source removal' },
  { them: 'No proof of what was removed', us: 'Before-and-after photos sent to you' },
  { them: 'Uncertified or subcontracted labor', us: 'NADCA-certified technicians every time' },
  { them: 'Variable pricing on job day', us: 'Written flat-rate quote, no surprises' },
  { them: 'Generic cleaning products', us: 'EPA-registered antimicrobial treatments' },
  { them: 'No follow-up or guarantee', us: '100% satisfaction — free re-clean if needed' },
];

export function WhyUsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section
      className="py-24"
      style={{ background: '#8a0c96' }}
      ref={ref}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div style={{ width: 40, height: 1, background: 'rgba(193,140,91,0.6)' }}/>
            <span className="section-label" style={{ color: '#c18c5b' }}>Why Choose Us</span>
            <div style={{ width: 40, height: 1, background: 'rgba(193,140,91,0.6)' }}/>
          </div>
          <h2
            className="font-heading font-extrabold text-white tracking-tight"
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out 0.1s',
            }}
          >
            The Unique Air Duct Difference
          </h2>
        </div>

        {/* Comparison columns */}
        <div
          className="relative overflow-hidden"
          style={{
            border: '1px solid rgba(193,140,91,0.35)',
            borderRadius: 0,
          }}
        >
          {/* Column headers */}
          <div
            className="grid grid-cols-2"
            style={{
              borderBottom: '1px solid rgba(192,17,210,0.2)',
              opacity: inView ? 1 : 0,
              transition: 'opacity 0.4s ease 0.2s',
            }}
          >
            <div className="py-4 px-3 sm:px-6 text-center border-r border-primary/20">
              <span className="font-heading font-semibold text-white/50 text-sm sm:text-lg">Other Companies</span>
            </div>
            <div className="py-4 px-3 sm:px-6 text-center" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <span className="font-heading font-bold text-white text-base sm:text-xl">Unique Air Duct</span>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <ComparisonRow
              key={i}
              them={row.them}
              us={row.us}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonRow({ them, us, index, inView }: {
  them: string;
  us: string;
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className="grid grid-cols-2 group"
      style={{
        borderBottom: index < 5 ? '1px solid rgba(192,17,210,0.2)' : 'none',
        minHeight: '64px',
      }}
    >
      {/* Left cell */}
      <div
        className="flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 border-r border-primary/20"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateX(0)' : 'translateX(-20px)',
          transition: `opacity 0.4s ease ${0.3 + index * 0.06}s, transform 0.4s ease ${0.3 + index * 0.06}s`,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b84032" strokeWidth="2.5">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
        <span
          className="font-body text-white/60 text-xs sm:text-sm group-hover:text-white/40 transition-colors duration-150"
          style={{ fontSize: undefined }}
        >
          {them}
        </span>
      </div>

      {/* Right cell */}
      <div
        className="flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 group-hover:bg-white/10 transition-colors duration-150"
        style={{
          background: 'rgba(255,255,255,0.05)',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateX(0)' : 'translateX(20px)',
          transition: `opacity 0.4s ease ${0.3 + index * 0.06}s, transform 0.4s ease ${0.3 + index * 0.06}s`,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c18c5b" strokeWidth="2.5">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span
          className="font-body font-medium text-white/95 group-hover:text-white text-xs sm:text-sm transition-colors duration-150"
          style={{ fontSize: undefined }}
        >
          {us}
        </span>
      </div>
    </div>
  );
}
