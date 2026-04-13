import Link from 'next/link';
import Image from 'next/image';
import { services, areas } from '@/lib/data';

export function Footer() {
  return (
    <footer style={{ background: '#0f0612' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Logo + description */}
          <div className="lg:col-span-1">
            <Link href="/">
              <Image
                src="/logo.jpg"
                alt="Unique Air Duct"
                width={120}
                height={40}
                className="object-contain mb-4"
                style={{ maxHeight: '40px', width: 'auto' }}
              />
            </Link>
            <p
              className="font-body"
              style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}
            >
              Proudly serving Los Angeles and Southern California communities with cleaner, healthier indoor air.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3
              className="font-heading font-semibold uppercase tracking-widest mb-4"
              style={{ fontSize: '12px', color: '#c18c5b' }}
            >
              Services
            </h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="font-body transition-colors duration-150 hover:text-white"
                    style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Areas */}
          <div>
            <h3
              className="font-heading font-semibold uppercase tracking-widest mb-4"
              style={{ fontSize: '12px', color: '#c18c5b' }}
            >
              Service Areas
            </h3>
            <ul className="space-y-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/areas/${a.slug}/`}
                    className="font-body transition-colors duration-150 hover:text-white"
                    style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
                  >
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3
              className="font-heading font-semibold uppercase tracking-widest mb-4"
              style={{ fontSize: '12px', color: '#c18c5b' }}
            >
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:5558472190"
                  className="font-body hover:text-white transition-colors duration-150"
                  style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
                >
                  (555) 847-2190
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@uniqueairduct.com"
                  className="font-body hover:text-white transition-colors duration-150"
                  style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
                >
                  info@uniqueairduct.com
                </a>
              </li>
              <li
                className="font-body"
                style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}
              >
                Serving Los Angeles &amp; Southern California
              </li>
              <li
                className="font-body"
                style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}
              >
                Mon–Fri: 8am–6pm<br/>Sat: 9am–3pm
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(192,17,210,0.15)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="font-body"
            style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}
          >
            &copy; {new Date().getFullYear()} Unique Air Duct. All rights reserved.{' '}
            <Link href="/privacy-policy/" className="hover:text-white transition-colors">Privacy Policy</Link>
            {' · '}
            <Link href="/sitemap-page/" className="hover:text-white transition-colors">Sitemap</Link>
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {['facebook', 'instagram', 'yelp', 'google'].map((s) => (
              <a
                key={s}
                href="#"
                className="transition-colors duration-150 hover:text-white"
                style={{ color: 'rgba(255,255,255,0.4)' }}
                aria-label={s}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
