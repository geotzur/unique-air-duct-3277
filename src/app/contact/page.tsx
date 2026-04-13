import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Contact Unique Air Duct | Free Estimates Los Angeles, CA',
  description:
    'Contact Unique Air Duct for a free, no-obligation estimate in Los Angeles and Southern California. Same-week appointments available. Call (555) 847-2190.',
  alternates: { canonical: 'https://uniqueairduct.com/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact/' },
        ]}
      />
      <section className="py-20" style={{ background: '#f5f0ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="section-label-row">
            <div className="section-hairline"/>
            <span className="section-label">Get in Touch</span>
          </div>
          <h1
            className="font-heading font-extrabold tracking-tight text-text-primary mb-4"
            style={{ fontSize: 'clamp(32px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            Contact Unique Air Duct
          </h1>
          <p className="font-body text-text-secondary max-w-xl" style={{ fontSize: '18px', lineHeight: 1.7 }}>
            Ready to schedule? Get in touch for a free estimate and same-week availability throughout Southern California.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact form */}
            <div>
              <h2 className="font-heading font-bold text-text-primary mb-6" style={{ fontSize: '28px' }}>Request a Free Estimate</h2>
              <form className="space-y-5">
                <div>
                  <label className="block font-body text-sm font-medium text-text-primary mb-1.5">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full font-body text-sm border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    style={{ background: '#f5f0ff', borderRadius: 0 }}
                    placeholder="Your name"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-sm font-medium text-text-primary mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="w-full font-body text-sm border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                      style={{ background: '#f5f0ff', borderRadius: 0 }}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-text-primary mb-1.5">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full font-body text-sm border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                      style={{ background: '#f5f0ff', borderRadius: 0 }}
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-text-primary mb-1.5">Service Needed</label>
                  <select
                    name="service"
                    className="w-full font-body text-sm border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    style={{ background: '#f5f0ff', borderRadius: 0 }}
                  >
                    <option value="">Select a service</option>
                    <option>Residential Air Duct Cleaning</option>
                    <option>Commercial Air Duct Cleaning</option>
                    <option>Dryer Vent Cleaning</option>
                    <option>Air Duct Sanitizing</option>
                    <option>HVAC Coil Cleaning</option>
                    <option>Air Duct Sealing</option>
                    <option>Mold Remediation</option>
                    <option>New Construction Duct Cleaning</option>
                    <option>Indoor Air Quality Testing</option>
                  </select>
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-text-primary mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full font-body text-sm border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    style={{ background: '#f5f0ff', borderRadius: 0 }}
                    placeholder="Tell us about your home and what you need..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full font-body font-medium text-white rounded-full py-4 transition-colors duration-200"
                  style={{ background: '#c011d2', fontSize: '16px' }}
                >
                  Send Request
                </button>
              </form>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '28px' }}>Contact Information</h2>

              <div className="space-y-4">
                {[
                  { icon: 'phone', label: 'Phone', value: '(555) 847-2190', href: 'tel:5558472190' },
                  { icon: 'email', label: 'Email', value: 'info@uniqueairduct.com', href: 'mailto:info@uniqueairduct.com' },
                  { icon: 'location', label: 'Service Area', value: 'Los Angeles and Southern California', href: null },
                  { icon: 'clock', label: 'Hours', value: 'Mon–Fri: 8am–6pm | Sat: 9am–3pm', href: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-5 border border-border" style={{ background: '#f5f0ff', borderRadius: 0 }}>
                    <div className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: '44px', height: '44px', background: '#c011d2' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        {item.icon === 'phone' && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>}
                        {item.icon === 'email' && <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>}
                        {item.icon === 'location' && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>}
                        {item.icon === 'clock' && <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                      </svg>
                    </div>
                    <div>
                      <span className="block font-body text-xs font-medium text-text-secondary uppercase tracking-wide mb-0.5">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="font-body text-text-primary hover:text-primary transition-colors" style={{ fontSize: '15px' }}>{item.value}</a>
                      ) : (
                        <span className="font-body text-text-primary" style={{ fontSize: '15px' }}>{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="p-6 border border-border" style={{ background: '#1a0a1e', borderRadius: 0 }}>
                <h3 className="font-heading font-bold text-white mb-3" style={{ fontSize: '16px' }}>Licensed & Certified</h3>
                <div className="flex flex-wrap gap-2">
                  {['NADCA Certified', 'EPA Compliant', 'Licensed', 'Insured', 'Bonded'].map((c) => (
                    <span key={c} className="font-body text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(192,17,210,0.15)', color: '#d84ee0' }}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
