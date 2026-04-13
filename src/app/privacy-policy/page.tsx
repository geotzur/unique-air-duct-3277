import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy | Unique Air Duct',
  description: 'Privacy policy for Unique Air Duct — Los Angeles air duct cleaning company. Learn how we collect and use your information.',
  alternates: { canonical: 'https://uniqueairduct.com/privacy-policy/' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', item: '/' },
          { name: 'Privacy Policy', item: '/privacy-policy/' },
        ]}
      />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-heading font-extrabold tracking-tight text-text-primary mb-8" style={{ fontSize: '48px' }}>
            Privacy Policy
          </h1>
          <div className="space-y-6 font-body text-text-secondary" style={{ fontSize: '16px', lineHeight: 1.8 }}>
            <p><strong className="text-text-primary">Effective Date:</strong> April 1, 2026</p>

            <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '22px' }}>Information We Collect</h2>
            <p>When you use our contact form, we collect your name, email address, phone number, and the message you submit. This information is used solely to respond to your inquiry and schedule services.</p>

            <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '22px' }}>How We Use Your Information</h2>
            <p>We use the information you provide to respond to service inquiries, schedule appointments, and communicate about your service. We do not sell, share, or distribute your personal information to third parties except as necessary to fulfill our services.</p>

            <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '22px' }}>Third-Party Services</h2>
            <p>Our website uses the following third-party services: Netlify (website hosting), Google Fonts (typography), and Google Analytics (anonymous usage data). Each of these services has its own privacy policy.</p>

            <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '22px' }}>Cookies</h2>
            <p>Our website may use cookies for analytics purposes. You can disable cookies in your browser settings. We do not use cookies for advertising or tracking across other websites.</p>

            <h2 className="font-heading font-bold text-text-primary" style={{ fontSize: '22px' }}>Contact</h2>
            <p>
              If you have questions about this privacy policy, please contact us at{' '}
              <a href="mailto:info@uniqueairduct.com" style={{ color: '#c011d2' }}>info@uniqueairduct.com</a> or call{' '}
              <a href="tel:5558472190" style={{ color: '#c011d2' }}>(555) 847-2190</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
