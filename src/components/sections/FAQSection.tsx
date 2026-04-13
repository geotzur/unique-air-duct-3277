'use client';

import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { faqItems } from '@/lib/data';

export function FAQSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (inView) {
      setActiveIndex(0);
    }
  }, [inView]);

  const active = faqItems[activeIndex];

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: '#1a0a1e' }}
      ref={ref}
    >
      {/* Decorative duct ring */}
      <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 pointer-events-none opacity-[0.08]">
        <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
          <circle cx="130" cy="130" r="128" stroke="#c011d2" strokeWidth="1.5"/>
          <circle cx="130" cy="130" r="88" stroke="#c011d2" strokeWidth="1.5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Common Questions</span>
          </div>
          <h2
            className="font-heading font-extrabold tracking-tight text-white"
            style={{
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out',
            }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* Split panel */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-0" style={{ minHeight: 'auto' }}>
          {/* Left: question list */}
          <div
            className="md:border-r border-white/10 pr-0"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s',
            }}
          >
            {faqItems.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="w-full text-left flex items-start gap-3 py-4 px-4 transition-all duration-200"
                style={{
                  minHeight: '56px',
                  background: activeIndex === i ? 'rgba(192,17,210,0.12)' : 'transparent',
                  borderLeft: activeIndex === i ? '2px solid #c18c5b' : '2px solid transparent',
                  color: activeIndex === i ? '#ffffff' : 'rgba(255,255,255,0.6)',
                }}
              >
                <span
                  className="font-heading font-semibold text-sm leading-snug mt-0.5"
                  style={{ fontSize: '15px' }}
                >
                  {item.question}
                </span>
              </button>
            ))}
          </div>

          {/* Right: answer */}
          <div
            className="pl-0 md:pl-14 pt-6 md:pt-0 border-t border-white/10 md:border-t-0"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(20px)',
              transition: 'opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s',
            }}
          >
            <div
              className="faq-scroll overflow-y-auto"
              style={{ maxHeight: 'clamp(280px, 60vh, 400px)' }}
              key={activeIndex}
            >
              <p
                className="font-heading font-semibold text-white mb-3"
                style={{ fontSize: '18px', lineHeight: 1.3 }}
              >
                {active.question}
              </p>
              <p
                className="font-body leading-relaxed"
                style={{ fontSize: '17px', color: 'rgba(255,255,255,0.85)' }}
              >
                {active.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
