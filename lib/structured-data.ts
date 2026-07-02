import { siteConfig } from '@/lib/site';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: { '@type': 'PostalAddress', streetAddress: 'Ombahal', addressLocality: 'Kathmandu', addressCountry: 'NP' },
  areaServed: ['Nepal', 'Global'],
  serviceType: ['AI Marketing Strategy', 'Marketing Automation', 'Paid Advertising', 'Digital Marketing Consulting']
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.person,
  jobTitle: siteConfig.role,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: siteConfig.location,
  url: siteConfig.url,
  worksFor: { '@type': 'Organization', name: siteConfig.name }
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  potentialAction: { '@type': 'SearchAction', target: siteConfig.url + '/blog?search={search_term_string}', 'query-input': 'required name=search_term_string' }
};

export function serviceSchema(name: string, description: string, slug: string) {
  return { '@context': 'https://schema.org', '@type': 'Service', name, description, provider: { '@type': 'ProfessionalService', name: siteConfig.name, url: siteConfig.url }, areaServed: ['Nepal', 'Global'], url: siteConfig.url + '/services/' + slug };
}
