import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts, services } from '@/lib/data';
import { CTASection } from '@/components/sections/CTASection';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Unique Air Duct Blog`,
    description: post.excerpt,
    keywords: [
      'air duct cleaning California',
      'indoor air quality Los Angeles',
      post.category,
      'NADCA certified cleaning',
      'Southern California HVAC',
    ],
    alternates: { canonical: `https://uniqueairduct.com/blog/${post.slug}/` },
    openGraph: {
      title: `${post.title} | Unique Air Duct Blog`,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = services.slice(0, 3);

  return (
    <>
      <ArticleJsonLd
        headline={post.title}
        description={post.excerpt}
        datePublished="2026-04-01"
        url={`/blog/${post.slug}/`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Blog', item: '/blog/' },
          { name: post.title, item: `/blog/${post.slug}/` },
        ]}
      />

      <section className="py-16" style={{ background: '#f5f0ff' }}>
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/blog/" className="inline-flex items-center gap-2 font-body text-sm text-text-secondary hover:text-primary mb-6 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Back to Blog
          </Link>
          <span
            className="inline-block font-body text-xs font-medium uppercase tracking-wider mb-4 px-2 py-1"
            style={{ background: 'rgba(192,17,210,0.1)', color: '#c011d2' }}
          >
            {post.category}
          </span>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', lineHeight: 1.1 }}
          >
            {post.title}
          </h1>
          <p className="font-body text-text-secondary" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center justify-center rounded-full" style={{ width: '36px', height: '36px', background: '#8a0c96' }}>
              <span className="font-heading font-semibold text-white text-xs">UA</span>
            </div>
            <div>
              <span className="font-body text-sm font-medium text-text-primary">Unique Air Duct Team</span>
              <span className="font-body text-xs text-text-secondary ml-2">· April 2026</span>
            </div>
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div
            className="h-64 mb-10 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #f5f0ff 0%, #e8d5f0 100%)', borderRadius: 0 }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#c011d2" strokeWidth="1.2">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
            </svg>
          </div>

          {post.content.map((para, i) => (
            <p key={i} className="font-body text-text-secondary mb-6" style={{ fontSize: '17px', lineHeight: 1.8 }}>
              {para}
            </p>
          ))}

          {/* Related services */}
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="font-heading font-bold text-text-primary mb-6" style={{ fontSize: '22px' }}>Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  className="block p-4 border border-border hover:border-primary transition-colors"
                  style={{ borderRadius: 0 }}
                >
                  <span className="font-heading font-bold text-text-primary text-sm block mb-1">{s.name}</span>
                  <span className="font-body text-text-secondary text-xs line-clamp-2">{s.short_description}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CTASection />
    </>
  );
}
