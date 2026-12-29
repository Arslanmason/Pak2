import { mockProjects } from './projects';
import { servicesData } from './services';

export interface PhotoGalleryEntry {
  id: string;
  src: string;
  title: string;
  description: string;
  serviceId: string;
  serviceTitle: string;
  badge: string;
}

const SERVICE_TITLE_MAP: Record<string, string> = Object.fromEntries(
  servicesData.map((s) => [s.id, s.title])
);

const PROJECT_TO_SERVICE_ID: Record<string, string> = {
  'proj-shaft-machining-01': 'ship-vessel-repairs',
  'proj-pinion-gear-shaft-02': 'ship-vessel-repairs',
  'proj-centrifugal-pump-03': 'vessel-maintenance',
  'proj-heat-exchanger-10': 'vessel-maintenance',
  'proj-rudder-stock-04': 'ship-vessel-repairs',
  'proj-kort-nozzle-tug-12': 'ship-vessel-repairs',
  'proj-propeller-ndt-05': 'vessel-inspection',
  'proj-cutless-bearing-11': 'ship-vessel-repairs',
  'proj-deck-hatch-tank-06': 'tank-cleaning-gas-freeing',
  'proj-drydock-hull-07': 'hull-blasting-painting',
  'proj-emergency-hull-08': 'ship-vessel-repairs',
  'proj-yacht-refit-09': 'hull-blasting-painting',
};

const IMAGE_SERVICE_OVERRIDES: Record<string, string> = {
  '/images/ndl_electroplating_workshop.webp': 'electroplating-corrosion-control',
  '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__2__c03f47ad.jpeg': 'electroplating-corrosion-control',
  '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__1__4d45ae7a.jpeg': 'electroplating-corrosion-control',
  '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03__1__fc2573fb.jpeg': 'electroplating-corrosion-control',
  '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26_ee339488.jpeg': 'electroplating-corrosion-control',
  '/images/ndl_hull_repair_drydock.webp': 'hull-blasting-painting',
  '/images/ndl_deck_repair_grinding.webp': 'hull-blasting-painting',
  '/images/ndl_graving_dock_lagos.webp': 'ship-vessel-repairs',
  '/images/ndl_tug_drydock_lagos.webp': 'ship-vessel-repairs',
  '/images/ndl_yacht_crane_lift.webp': 'ship-vessel-repairs',
  '/images/ndl_cargo_ship_berth.webp': 'vessel-purchase-acquisition',
  '/images/v2_ng_emergency_response_1786695250616.webp': 'ship-vessel-repairs',
  '/images/vessel_pilot_boat.webp': 'ship-vessel-building',
};

const ADDITIONAL_GALLERY_ENTRIES: Array<{
  src: string;
  title: string;
  description: string;
  serviceId: string;
  badge: string;
}> = [
  {
    src: '/images/ndl_shipbuilding_slipway.webp',
    title: 'Naval Dockyard Slipway Construction',
    description:
      'Purpose-built steel hull fabrication and block assembly on the Naval Dockyard slipway in Lagos, supporting commercial barges, pushers, and coastal utility craft.',
    serviceId: 'ship-vessel-building',
    badge: 'Ship Building',
  },
  {
    src: '/images/vessel_hopper_dredger.webp',
    title: 'Trailing Suction Hopper Dredger Engineering',
    description:
      'Heavy-duty marine fabrication, wear-resistant piping, and propulsion outfitting tailored for West African dredging and coastal reclamation vessels.',
    serviceId: 'ship-vessel-building',
    badge: 'Dredger Craft',
  },
  {
    src: '/images/v2_ng_marine_engineer_1786695145035.webp',
    title: 'Senior Marine Engineering Advisory',
    description:
      'On-site technical supervision, drydock repair specification planning, and IACS classification liaison led by experienced marine engineers in Lagos.',
    serviceId: 'marine-engineering-consultancy',
    badge: 'Consultancy',
  },
  {
    src: '/images/ndl_osv_drydock_lagos.webp',
    title: 'Offshore Support Vessel Drydock Planning',
    description:
      'Owner-representative coordination and critical-path docking management for offshore support vessels undergoing scheduled special surveys at Naval Dockyard.',
    serviceId: 'marine-engineering-consultancy',
    badge: 'Drydock Advisory',
  },
  {
    src: '/images/v2_ng_marine_inspection_1786695179278.webp',
    title: 'Onboard Vessel Condition Survey',
    description:
      'Comprehensive pre-purchase, on-hire, and statutory machinery inspections documenting structural steelwork, safety readiness, and defect logs.',
    serviceId: 'vessel-inspection',
    badge: 'Condition Survey',
  },
  {
    src: '/images/v2_ng_vessel_acquisition_1786695204400.webp',
    title: 'Vessel Purchase & Fleet Acquisition',
    description:
      'End-to-end technical vetting, candidate hull screening, refit budgeting, and handover support for commercial tugboats, barges, tankers, and OSVs.',
    serviceId: 'vessel-purchase-acquisition',
    badge: 'Acquisition',
  },
  {
    src: '/images/v2_ng_marine_equipment_1786695240939.webp',
    title: 'Genuine Marine Machinery & Spare Sourcing',
    description:
      'Procurement of certified propulsion components, bearings, mechanical seals, sacrificial anodes, and auxiliary spares for urgent dockyard turnarounds.',
    serviceId: 'vessel-purchase-acquisition',
    badge: 'Procurement',
  },
  {
    src: '/images/vessel_offshore_support.webp',
    title: 'OSV Auxiliary & Planned Maintenance',
    description:
      'Preventive overhaul programs covering pumps, coolers, shaft bearings, and engine-room auxiliaries to protect offshore charter uptime.',
    serviceId: 'vessel-maintenance',
    badge: 'Fleet Maintenance',
  },
  {
    src: '/images/vessel_tanker_commercial.webp',
    title: 'Commercial Tanker Tank Prep & Gas-Freeing',
    description:
      'Confined-space tank cleaning, ventilation, gas-freeing, and watertight manhole gasket renewal ahead of hot-work and statutory cargo tank surveys.',
    serviceId: 'tank-cleaning-gas-freeing',
    badge: 'Tanker Safety',
  },
];

function buildPhotoGallery(): PhotoGalleryEntry[] {
  const seen = new Set<string>();
  const items: PhotoGalleryEntry[] = [];

  for (const project of mockProjects) {
    const projectImages = [project.image, ...(project.secondaryImages ?? [])];
    const captions = project.imageCaptions ?? [];

    projectImages.forEach((src, idx) => {
      if (!src || seen.has(src)) return;
      seen.add(src);

      const serviceId =
        IMAGE_SERVICE_OVERRIDES[src] ??
        PROJECT_TO_SERVICE_ID[project.id] ??
        'ship-vessel-repairs';

      items.push({
        id: `${project.id}-${idx}`,
        src,
        title: project.title,
        description: captions[idx] ?? project.shortDescription,
        serviceId,
        serviceTitle: SERVICE_TITLE_MAP[serviceId] ?? 'Ship & Vessel Repairs',
        badge: project.badge,
      });
    });
  }

  ADDITIONAL_GALLERY_ENTRIES.forEach((entry, idx) => {
    if (seen.has(entry.src)) return;
    seen.add(entry.src);

    items.push({
      id: `additional-${idx}`,
      src: entry.src,
      title: entry.title,
      description: entry.description,
      serviceId: entry.serviceId,
      serviceTitle: SERVICE_TITLE_MAP[entry.serviceId] ?? 'Ship & Vessel Repairs',
      badge: entry.badge,
    });
  });

  return items;
}

export const photoGalleryItems: PhotoGalleryEntry[] = buildPhotoGallery();
