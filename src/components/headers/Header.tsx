'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { services } from '@/lib/data';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Areas', href: '/areas/' },
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Normalise pathname: ensure trailing slash to match navLinks hrefs
  const normalise = (p: string | null) => {
    if (!p) return '';
    return p.endsWith('/') ? p : p + '/';
  };
  const activeLink = mounted ? normalise(pathname) : '';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.96)' : '#ffffff',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          boxShadow: scrolled ? '0 2px 20px rgba(21,10,24,0.08)' : 'none',
          height: '72px',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.jpg"
              alt="Unique Air Duct"
              width={140}
              height={44}
              className="object-contain"
              style={{ maxHeight: '44px', width: 'auto' }}
              priority
            />
          </Link>

          {/* Nav links - centered, desktop only */}
          <nav className="hidden md:flex items-center gap-8 relative">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-body text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200 py-2"
                style={{
                  color: activeLink === link.href ? '#150a18' : undefined,
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-200"
                  style={{ width: activeLink === link.href ? '100%' : '0%' }}
                />
              </Link>
            ))}
          </nav>

          {/* Right: phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:5558472190"
              className="font-body text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              (555) 847-2190
            </a>
            <Link
              href="/contact/"
              className="bg-primary text-white font-body text-sm font-medium rounded-full px-6 py-2.5 hover:bg-primary-dark transition-colors duration-200"
              style={{ height: '40px', display: 'flex', alignItems: 'center' }}
            >
              Get Free Quote
            </Link>
          </div>

          {/* Hamburger - mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-text-primary"
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`h-0.5 bg-current transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-0.5 bg-current transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-current transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile menu - slide down */}
      <div
        className="md:hidden fixed inset-0 z-30 transition-all duration-300"
        style={{
          pointerEvents: mobileOpen ? 'all' : 'none',
          opacity: mobileOpen ? 1 : 0,
        }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(21,10,24,0.6)' }}
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel */}
        <div
          className="absolute left-0 right-0 top-0 bg-white flex flex-col transition-transform duration-300"
          style={{
            transform: mobileOpen ? 'translateY(0)' : 'translateY(-100%)',
            minHeight: '100vh',
            paddingTop: '80px',
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 p-2 text-text-primary"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-6 font-body text-base font-medium border-b border-border"
                style={{
                  minHeight: '48px',
                  color: activeLink === link.href ? '#c011d2' : '#150a18',
                  borderLeft: activeLink === link.href ? '3px solid #c011d2' : '3px solid transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-6 space-y-3">
            <a
              href="tel:5558472190"
              className="block w-full text-center border-2 border-primary text-primary font-body font-medium rounded-full py-3.5"
            >
              (555) 847-2190
            </a>
            <Link
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-primary text-white font-body font-medium rounded-full py-3.5"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div style={{ height: '72px' }} />
    </>
  );
}
