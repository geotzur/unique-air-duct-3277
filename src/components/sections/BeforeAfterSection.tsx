'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { getBeforeAfterImages } from '@/lib/images';

export function BeforeAfterSection() {
  const { ref: sectionRef, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const images = getBeforeAfterImages('residential-air-duct-cleaning');

  // Hint animation on enter
  useEffect(() => {
    if (inView && !hinted) {
      const timer = setTimeout(() => {
        setHinted(true);
        // Bob: 0 → 24px → -24px → 0 in 1200ms
        let start: number;
        const animate = (ts: number) => {
          if (!start) start = ts;
          const elapsed = (ts - start) / 1200;
          if (elapsed >= 1) { setSliderPos(50); return; }
          const val = 50 + 24 * Math.sin(elapsed * Math.PI * 2) * (1 - elapsed);
          setSliderPos(val);
          requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [inView, hinted]);

  const getPos = useCallback((clientX: number) => {
    if (!containerRef.current) return 50;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    return Math.min(100, Math.max(0, (x / rect.width) * 100));
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setSliderPos(getPos(e.clientX));
  }, [isDragging, getPos]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    setSliderPos(getPos(e.touches[0].clientX));
  }, [isDragging, getPos]);

  const handleBoundary = (pos: number) => {
    if (pos <= 0 || pos >= 100) {
      // Pulse
    }
  };

  return (
    <section
      className="py-24"
      style={{ background: '#f5f0ff' }}
      ref={sectionRef}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">The Difference We Make</span>
          </div>
          <h2
            className="font-heading font-extrabold tracking-tight text-text-primary"
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out 0.1s',
            }}
          >
            See the Before and After
          </h2>
        </div>

        {/* Slider */}
        <div
          className="relative overflow-hidden select-none"
          ref={containerRef}
          style={{
            height: 'clamp(280px, 40vw, 540px)',
            borderRadius: 0,
            cursor: isDragging ? 'grabbing' : 'grab',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.5s ease 0.2s',
          }}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
        >
          {/* After (right) image - full width */}
          <div className="absolute inset-0">
            {images?.after ? (
              <Image src={images.after} alt="After duct cleaning" fill className="object-cover" loading="lazy"/>
            ) : (
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #c011d2 0%, #d84ee0 100%)' }}/>
            )}
            <span
              className="absolute top-4 right-4 font-heading font-bold text-white text-xs uppercase tracking-widest px-3 py-1"
              style={{ background: 'rgba(21,10,24,0.6)', borderRadius: '999px' }}
            >
              After
            </span>
          </div>

          {/* Before (left) image - clipped */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            {images?.before ? (
              <Image src={images.before} alt="Before duct cleaning" fill className="object-cover" loading="lazy"/>
            ) : (
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #6b5a72 0%, #8a0c96 100%)' }}/>
            )}
            <span
              className="absolute top-4 left-4 font-heading font-bold text-white text-xs uppercase tracking-widest px-3 py-1"
              style={{ background: 'rgba(21,10,24,0.6)', borderRadius: '999px' }}
            >
              Before
            </span>
          </div>

          {/* Handle */}
          <div
            className="absolute top-0 bottom-0 flex items-center justify-center"
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)', zIndex: 10 }}
          >
            <div className="w-px h-full bg-white/30 absolute"/>
            <div
              className="relative flex items-center justify-center rounded-full text-white"
              style={{
                width: '48px',
                height: '48px',
                background: '#c011d2',
                boxShadow: '0 0 0 3px #c18c5b',
                transition: 'transform 0.15s ease',
                transform: isDragging ? 'scale(1.1)' : 'scale(1)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
                <polyline points="9 18 15 12 9 6" transform="translate(8,0)"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Caption row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <p className="font-body text-text-secondary text-sm">Before: Accumulated dust, allergens, and debris blocking airflow throughout your duct system.</p>
          <p className="font-body text-sm font-medium" style={{ color: '#c011d2' }}>After: Sanitized, clear airflow paths — measurably cleaner air from the first cycle.</p>
        </div>
      </div>
    </section>
  );
}
