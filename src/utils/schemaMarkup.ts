export interface MarineServiceSchemaParams {
  serviceName: string;
  serviceDescription: string;
  serviceUrl?: string;
  imageUrl?: string;
}

export function generateMarineServiceSchema({
  serviceName,
  serviceDescription,
  serviceUrl,
  imageUrl,
}: MarineServiceSchemaParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl || 'https://pakengineering.com.ng/services',
    image: imageUrl || 'https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp',
    provider: {
      '@type': 'ProfessionalService',
      name: 'PAK Engineering Ltd',
      legalName: 'PAK Engineering Ltd',
      image: 'https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp',
      url: 'https://pakengineering.com.ng',
      logo: 'https://pakengineering.com.ng/logo.svg',
      telephone: '+234 803 333 8495',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Naval Dockyard 28, Ahmadu Bello Way, Victoria Island',
        addressLocality: 'Lagos',
        addressRegion: 'Lagos State',
        postalCode: '101241',
        addressCountry: 'NG',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '6.4281',
        longitude: '3.4219',
      }
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Nigeria',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Lagos State',
      },
      {
        '@type': 'Place',
        name: 'Gulf of Guinea',
      }
    ],
    category: 'Marine Engineering',
    serviceType: [
      'Marine Engineering',
      'Ship Repair',
      'Vessel Maintenance',
      'Naval Engineering',
      serviceName
    ]
  };
}
