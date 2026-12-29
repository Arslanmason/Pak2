import { generateMarineServiceSchema } from '../utils/schemaMarkup';
import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOStructuredDataProps {
  type?: 'Organization' | 'LocalBusiness' | 'Service';
  serviceName?: string;
  serviceDescription?: string;
  url?: string;
  imageUrl?: string;
}

export default function SEOStructuredData({
  type = 'LocalBusiness',
  serviceName,
  serviceDescription,
  url = 'https://pakengineering.com.ng/',
  imageUrl,
}: SEOStructuredDataProps) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://pakengineering.com.ng/#organization',
    name: 'PAK Engineering Ltd',
    legalName: 'PAK Engineering Ltd',
    url: 'https://pakengineering.com.ng',
    logo: 'https://pakengineering.com.ng/logo.svg',
    image: 'https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp',
    description: 'Premier marine engineering, ship repairs, vessel building, maintenance, pre-purchase vessel inspection, and technical consultancy services at Naval Dockyard, Victoria Island, Lagos, Nigeria.',
    telephone: '+234 803 333 8495',
    email: 'pakengineeringltd@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Naval Dockyard Complex, Ahmadu Bello Way, Victoria Island',
      addressLocality: 'Lagos',
      addressRegion: 'Lagos State',
      postalCode: '101241',
      addressCountry: 'NG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '6.4281',
      longitude: '3.4219',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Lagos State',
      },
      {
        '@type': 'Country',
        name: 'Nigeria',
      },
      {
        '@type': 'Place',
        name: 'Gulf of Guinea & West Africa',
      },
    ],
    knowsAbout: [
      'Marine Engineering',
      'Ship Repair & Maintenance',
      'Vessel Construction',
      'Pre-Purchase Vessel Inspection',
      'Naval Architecture Consultancy',
      'Diesel Main Engine Overhaul',
      'Hull Steel Fabrication',
    ],
    priceRange: '$$$',
    hasMap: 'https://maps.google.com/?q=Naval+Dockyard+Victoria+Island+Lagos',
  };

  const serviceSchema = serviceName ? generateMarineServiceSchema({
    serviceName,
    serviceDescription: serviceDescription || `Professional ${serviceName} provided by PAK Engineering Ltd at Naval Dockyard, Victoria Island, Lagos, Nigeria.`,
    serviceUrl: url,
    imageUrl,
  }) : null;

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      {serviceSchema && (
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      )}
    </Helmet>
  );
}
