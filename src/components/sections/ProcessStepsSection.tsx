'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { processSteps } from '@/lib/data';

const stepIcons: Record<number, React.ReactNode> = {
  1: (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  2: (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  3: (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.5">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
    </svg>
  ),
  4: (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.5">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
};

export function ProcessStepsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [activeTab, setActiveTab] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const autoRef = useRef<NodeJS.Timeout | null>(null);
  const hovered = useRef(false);

  const switchTab = (index: number) => {
    if (index === activeTab) return;
    setTransitioning(true);
    setContentVisible(false);
    setTimeout(() => {
      setActiveTab(index);
      setContentVisible(true);
      setTransitioning(false);
    }, 125);
  };

  // Auto-advance
  useEffect(() => {
    if (!inView) return;
    autoRef.current = setInterval(() => {
      if (!hovered.current) {
        switchTab((activeTab + 1) % processSteps.length);
      }
    }, 4000);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [inView, activeTab]);

  const step = processSteps[activeTab];

  return (
    <section
      className="py-24 bg-white"
      ref={ref}
      onMouseEnter={() => { hovered.current = true; }}
      onMouseLeave={() => { hovered.current = false; }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">How It Works</span>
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
            Our Four-Step Process
          </h2>
        </div>

        {/* Tabs */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-0"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.4s ease 0.2s, transform 0.4s ease 0.2s',
          }}
        >
          {processSteps.map((s, i) => (
            <button
              key={s.step}
              onClick={() => switchTab(i)}
              className="relative flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-3.5 text-left transition-all duration-150 min-w-0"
              style={{
                background: activeTab === i ? '#c011d2' : 'transparent',
                borderBottom: activeTab === i ? 'none' : '2px solid #e8d5f0',
                borderRadius: activeTab === i ? '4px 4px 0 0' : '0',
                color: activeTab === i ? '#ffffff' : '#6b5a72',
              }}
            >
              <span
                className="font-heading font-bold"
                style={{ fontSize: '13px', opacity: activeTab === i ? 0.7 : 0.6 }}
              >
                0{s.step}
              </span>
              <span className="font-heading font-bold text-xs sm:text-sm leading-tight">{s.title.split(' ').slice(0, 2).join(' ')}</span>
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-0"
          style={{
            background: '#f5f0ff',
            minHeight: 'auto',
            opacity: contentVisible ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        >
          {/* Left: icon */}
          <div className="flex items-center justify-center p-8 sm:p-12">
            {stepIcons[step.step]}
          </div>

          {/* Right: text */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h3
              className="font-heading font-bold text-text-primary mb-4"
              style={{ fontSize: '28px', lineHeight: 1.2 }}
            >
              {step.title}
            </h3>
            <p
              className="font-body text-text-secondary"
              style={{ fontSize: '16px', lineHeight: 1.6 }}
            >
              {step.description}
            </p>
            <a
              href="/contact/"
              className="inline-block mt-6 font-body text-sm font-medium"
              style={{ color: '#c011d2' }}
            >
              Learn more &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
