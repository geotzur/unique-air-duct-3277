'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: '12+', label: 'Years in California', numeric: 12, suffix: '+' },
  { value: '8,500+', label: 'Ducts Cleaned', numeric: 8500, suffix: '+' },
  { value: '4.9', label: 'Star Rating', numeric: 4.9, suffix: '', decimal: true },
  { value: '100%', label: 'Satisfaction Guaranteed', numeric: 100, suffix: '%' },
];

function CountUp({ target, suffix, decimal, started }: { target: number; suffix: string; decimal?: boolean; started: boolean }) {
  const [current, setCurrent] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const startTime = performance.now();
    const startVal = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic bezier
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = startVal + (target - startVal) * eased;
      setCurrent(val);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [started, target]);

  const display = decimal
    ? current.toFixed(1)
    : current >= 1000
    ? Math.floor(current).toLocaleString()
    : Math.floor(current).toString();

  return <>{display}{suffix}</>;
}

export function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
      id="statsbar"
      ref={ref}
      className="py-16"
      style={{ background: '#1a0a1e' }}
    >
      <div
        className="max-w-7xl mx-auto px-6"
        style={{
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center py-8 px-4 relative ${
                // Mobile 2-col: no border after cols 2 and 4 (index 1 and 3); Desktop 4-col: no border after last col (index 3)
                i % 2 === 1
                  ? 'border-r-0'
                  : 'border-r border-r-[rgba(192,17,210,0.30)] md:border-r-[rgba(192,17,210,0.30)]'
              } ${i === 3 ? 'md:border-r-0' : ''}`}
            >
              <div
                className="font-heading font-extrabold"
                style={{ fontSize: 'clamp(36px, 8vw, 56px)', lineHeight: 1, color: '#c18c5b' }}
              >
                <CountUp target={stat.numeric} suffix={stat.suffix} decimal={stat.decimal} started={inView} />
              </div>
              <div className="w-6 h-px mt-4 mb-3" style={{ background: 'rgba(193,140,91,0.5)' }}/>
              <div
                className="font-body"
                style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
