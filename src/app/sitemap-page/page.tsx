import type { Metadata } from 'next';
import Link from 'next/link';
import { services, areas, blogPosts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sitemap | Unique Air Duct',
  description: 'Full sitemap of Unique Air Duct website pages.',
};

export default function SitemapPage() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-heading font-extrabold tracking-tight text-text-primary mb-12" style={{ fontSize: '48px' }}>
          Sitemap
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Main pages */}
          <div>
            <h2 className="font-heading font-bold text-text-primary mb-4 pb-2 border-b border-border" style={{ fontSize: '18px' }}>
              Main Pages
            </h2>
            <ul className="space-y-2">
              {['/', '/about/', '/services/', '/areas/', '/blog/', '/contact/', '/testimonials/', '/privacy-policy/'].map((href) => (
                <li key={href}>
                  <Link href={href} className="font-body text-sm text-text-secondary hover:text-primary transition-colors">
                    {href}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-heading font-bold text-text-primary mb-4 pb-2 border-b border-border" style={{ fontSize: '18px' }}>
              Services
            </h2>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="font-body text-sm text-text-secondary hover:text-primary transition-colors">
                    /services/{s.slug}/
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h2 className="font-heading font-bold text-text-primary mb-4 pb-2 border-b border-border" style={{ fontSize: '18px' }}>
              Service Areas
            </h2>
            <ul className="space-y-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}/`} className="font-body text-sm text-text-secondary hover:text-primary transition-colors">
                    /areas/{a.slug}/
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog */}
          <div>
            <h2 className="font-heading font-bold text-text-primary mb-4 pb-2 border-b border-border" style={{ fontSize: '18px' }}>
              Blog
            </h2>
            <ul className="space-y-2">
              {blogPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="font-body text-sm text-text-secondary hover:text-primary transition-colors">
                    /blog/{p.slug}/
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Area + Service combos (sample) */}
          <div className="lg:col-span-2">
            <h2 className="font-heading font-bold text-text-primary mb-4 pb-2 border-b border-border" style={{ fontSize: '18px' }}>
              Area + Service Pages (Sample)
            </h2>
            <div className="grid grid-cols-2 gap-1">
              {areas.slice(0, 4).map((a) =>
                services.slice(0, 4).map((s) => (
                  <Link
                    key={`${a.slug}-${s.slug}`}
                    href={`/areas/${a.slug}/${s.slug}/`}
                    className="font-body text-xs text-text-secondary hover:text-primary transition-colors truncate"
                  >
                    /areas/{a.slug}/{s.slug}/
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
