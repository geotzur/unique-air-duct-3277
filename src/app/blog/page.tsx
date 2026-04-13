import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { CTASection } from '@/components/sections/CTASection';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Air Quality Blog | Unique Air Duct Los Angeles Tips & Guides',
  description:
    'Expert advice on air duct cleaning, dryer vent safety, wildfire smoke remediation, and indoor air quality for California homeowners from Unique Air Duct in Los Angeles.',
  alternates: { canonical: 'https://uniqueairduct.com/blog/' },
};

const categoryColors: Record<string, string> = {
  'Guides': '#c011d2',
  'Safety': '#b84032',
  'Tips': '#c18c5b',
};

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Blog', item: '/blog/' },
        ]}
      />
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Knowledge Center</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(36px, 4vw, 64px)', lineHeight: 1.05 }}
          >
            Indoor Air Quality Blog
          </h1>
          <p className="font-body text-text-secondary max-w-2xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            Expert guidance on air duct cleaning, HVAC maintenance, and indoor air quality for California homes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="group block border border-border hover:border-primary transition-colors duration-200"
                style={{ borderRadius: 0 }}
              >
                <div
                  className="h-48 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #f5f0ff 0%, #e8d5f0 100%)' }}
                >
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                </div>
                <div className="p-6">
                  <span
                    className="inline-block font-body text-xs font-medium uppercase tracking-wider mb-3 px-2 py-1"
                    style={{
                      background: `${categoryColors[post.category] ?? '#c011d2'}15`,
                      color: categoryColors[post.category] ?? '#c011d2',
                    }}
                  >
                    {post.category}
                  </span>
                  <h2 className="font-heading font-bold text-text-primary mb-2 group-hover:text-primary transition-colors" style={{ fontSize: '18px', lineHeight: 1.3 }}>
                    {post.title}
                  </h2>
                  <p className="font-body text-text-secondary text-sm line-clamp-3" style={{ lineHeight: 1.6 }}>
                    {post.excerpt}
                  </p>
                  <span className="inline-block mt-4 font-body text-sm font-medium" style={{ color: '#c011d2' }}>
                    Read article &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
