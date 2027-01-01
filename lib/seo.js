import {
  BRAND_DBA,
  BRAND_NAME,
  LEGAL_NAME,
  SITE_CITY,
  SITE_EMAIL,
  SITE_POSTAL,
  SITE_REGION,
  SITE_STREET,
} from './site'

const SITE_URL = 'https://myhairloss.com'
const SITE_NAME = BRAND_NAME
const SITE_DESCRIPTION = 'Brian Ivie fits custom hair systems, extensions, and laser therapy in a private suite at the Saint Louis Galleria.'
const DEFAULT_OG_IMAGE = ''

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HairSalon', 'LocalBusiness'],
    '@id': SITE_URL,
    name: BRAND_NAME,
    alternateName: BRAND_DBA,
    legalName: LEGAL_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: '+1-878-233-4247',
    email: SITE_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_STREET,
      addressLocality: SITE_CITY,
      addressRegion: SITE_REGION,
      postalCode: SITE_POSTAL,
      addressCountry: 'US',
    },
    founder: {
      '@type': 'Person',
      name: 'Brian Ivie',
      url: `${SITE_URL}/about`,
    },
    areaServed: {
      '@type': 'City',
      name: 'St. Louis',
      containedInPlace: { '@type': 'State', name: 'Missouri' },
    },
  }
}

export function generateArticleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    author: {
      '@type': 'Person',
      name: 'Brian Ivie',
      url: `${SITE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.dateModified || post.date,
      author: {
        '@type': 'Person',
        name: 'Brian Ivie',
      },
    },
    medicalAudience: {
      '@type': 'PatientAudience',
    },
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-878-233-4247',
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
  }
}

export function generateBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateServiceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'HairSalon',
      name: BRAND_NAME,
      url: SITE_URL,
      telephone: '+1-878-233-4247',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_STREET,
        addressLocality: SITE_CITY,
        addressRegion: SITE_REGION,
        postalCode: SITE_POSTAL,
        addressCountry: 'US',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'St. Louis',
    },
    serviceType: service.type || 'Hair Restoration',
  }
}

export function generateShopSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Brian Ivie Hair and Extensions shop',
    url: `${SITE_URL}/shop`,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: item.name,
        image: item.image ? `${SITE_URL}${item.image}` : undefined,
        brand: item.brand ? { '@type': 'Brand', name: item.brand } : undefined,
        sku: item.sku || undefined,
        description: item.description,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: item.price,
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/shop`,
        },
      },
    })),
  }
}

export function generateFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export { SITE_URL, SITE_NAME, SITE_DESCRIPTION, DEFAULT_OG_IMAGE }
