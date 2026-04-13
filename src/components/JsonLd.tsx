const BASE_URL = 'https://uniqueairduct.com';

const companyBase = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  name: 'Unique Air Duct',
  description:
    'NADCA-certified air duct cleaning, dryer vent cleaning, mold remediation, and indoor air quality testing across Los Angeles and Southern California.',
  url: BASE_URL,
  telephone: '(555) 847-2190',
  email: 'info@uniqueairduct.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 34.0522,
    longitude: -118.2437,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '127',
    bestRating: '5',
    worstRating: '1',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '15:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Los Angeles', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'San Fernando Valley', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Pasadena', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Long Beach', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Glendale', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Torrance', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Santa Monica', containedInPlace: { '@type': 'State', name: 'California' } },
    { '@type': 'City', name: 'Irvine', containedInPlace: { '@type': 'State', name: 'California' } },
  ],
  priceRange: '$$',
  sameAs: [`${BASE_URL}`],
};

interface BreadcrumbItem {
  name: string;
  item: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${BASE_URL}${crumb.item}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessJsonLd({ areaName }: { areaName?: string }) {
  const schema = areaName
    ? {
        ...companyBase,
        name: `Unique Air Duct — ${areaName}`,
        description: `NADCA-certified air duct cleaning in ${areaName}, California. Professional service from Unique Air Duct.`,
        areaServed: { '@type': 'City', name: areaName, containedInPlace: { '@type': 'State', name: 'California' } },
      }
    : companyBase;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ServiceJsonLdProps {
  name: string;
  description: string;
  areaName?: string;
  url: string;
}

export function ServiceJsonLd({ name, description, areaName, url }: ServiceJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: areaName ? `${name} in ${areaName}` : name,
    description,
    url: `${BASE_URL}${url}`,
    provider: {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      name: 'Unique Air Duct',
      telephone: '(555) 847-2190',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Los Angeles',
        addressRegion: 'CA',
        addressCountry: 'US',
      },
    },
    areaServed: areaName
      ? { '@type': 'City', name: areaName, containedInPlace: { '@type': 'State', name: 'California' } }
      : { '@type': 'State', name: 'California' },
    serviceType: name,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FaqItem {
  question: string;
  answer: string;
}

export function FAQJsonLd({ items }: { items: FaqItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ArticleJsonLdProps {
  headline: string;
  description: string;
  datePublished: string;
  url: string;
}

export function ArticleJsonLd({ headline, description, datePublished, url }: ArticleJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified: datePublished,
    author: {
      '@type': 'Organization',
      name: 'Unique Air Duct',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Unique Air Duct',
      url: BASE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}${url}`,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
