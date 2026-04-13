'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { services } from '@/lib/data';
import { getServiceImage } from '@/lib/images';

export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Decorative duct ring - top-right */}
      <div className="absolute top-0 right-0 pointer-events-none translate-x-1/3 -translate-y-1/3 opacity-10">
        <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
          <circle cx="170" cy="170" r="168" stroke="#c011d2" strokeWidth="1.5"/>
          <circle cx="170" cy="170" r="120" stroke="#c011d2" strokeWidth="1.5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <div
          className="mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">What We Do</span>
          </div>
          <h2
            className="font-heading font-extrabold tracking-tight text-text-primary"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              lineHeight: 1.05,
              clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.6s ease-out 0.1s',
            }}
          >
            Our Air Quality Services
          </h2>
        </div>

        {/* Hover-reveal grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[3px]">
          {services.map((service, i) => {
            const col = i % 3;
            const delay = col * 120 + Math.floor(i / 3) * 80;
            return (
              <ServiceCard
                key={service.slug}
                service={service}
                index={i}
                inView={inView}
                delay={delay}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index, inView, delay }: {
  service: typeof services[0];
  index: number;
  inView: boolean;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const imgSrc = getServiceImage(service.slug);

  return (
    <Link
      href={`/services/${service.slug}/`}
      className="block relative overflow-hidden cursor-pointer"
      style={{
        minHeight: '280px',
        background: '#1a0a1e',
        opacity: inView ? 1 : 0,
        transform: inView ? 'scale(1)' : 'scale(0.96)',
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
        borderBottom: hovered ? '1px solid #c011d2' : '1px solid rgba(192,17,210,0.20)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Index number */}
      <span
        className="absolute top-5 left-5 z-20 font-heading font-bold"
        style={{ fontSize: '13px', color: '#c011d2' }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Default state: centered title */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center px-6"
        style={{ opacity: hovered ? 0 : 1, transition: 'opacity 0.25s ease' }}
      >
        <span
          className="font-heading font-bold text-white text-center"
          style={{ fontSize: '22px', lineHeight: 1.2 }}
        >
          {service.name}
        </span>
      </div>

      {/* Hover state: image + description reveal */}
      <div
        className="absolute inset-0 z-10 flex flex-col"
        style={{
          clipPath: hovered ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
          transition: 'clip-path 0.38s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* Image - top 60% */}
        <div className="relative flex-shrink-0" style={{ height: '60%' }}>
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={service.name}
              fill
              className="object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{ background: 'linear-gradient(135deg, #8a0c96 0%, #c011d2 100%)' }}
            />
          )}
        </div>

        {/* Text - bottom 40% */}
        <div className="flex-1 bg-[#1a0a1e] p-4 flex flex-col justify-center">
          <span
            className="font-heading font-bold text-white block mb-1"
            style={{ fontSize: '18px', lineHeight: 1.2 }}
          >
            {service.name}
          </span>
          <p
            className="font-body text-white line-clamp-2"
            style={{ fontSize: '13px', opacity: 0.75 }}
          >
            {service.short_description}
          </p>
        </div>
      </div>
    </Link>
  );
}
