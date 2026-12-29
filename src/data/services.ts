import type { LucideIcon } from 'lucide-react';
import {
  Wrench,
  Settings,
  Hammer,
  Compass,
  ClipboardCheck,
  ShoppingCart,
  ShieldCheck,
  Paintbrush,
  Droplets,
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  detailedDescription: string[];
  keyFeatures: string[];
  categories?: string[];
  image: string;
  images: string[];
  icon: LucideIcon;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'ship-vessel-repairs',
    title: 'Ship & Vessel Repairs',
    shortDescription: 'Drydock & afloat hull, propulsion, shafting, and rudder repairs.',
    description:
      'Comprehensive structural, mechanical, and propulsion repair services executed at Naval Dockyard, Victoria Island, Lagos for ocean ships, OSVs, tankers, tugs, and workboats.',
    detailedDescription: [
      'PAK Engineering Ltd executes scheduled drydock and urgent afloat repairs spanning hull plating renewals, twin-screw rudder stock refurbishment, Kort nozzle maintenance, and heavy rotating machinery rebuilds.',
      'Our machinists, coded welders, and rigging teams work under structured critical-path scheduling to align every weld procedure, tolerance check, and hydrostatic test with IACS classification society expectations.',
      'From tail shaft straightening and propeller dye-penetrant NDT to A-bracket Cutless bearing press-fits and pinion gear shaft cladding, components are restored in-house for predictable dockyard turnaround.',
    ],
    keyFeatures: [
      'Tail shaft withdrawal, straightening & lathe turning',
      'Rudder stock removal, neck bush fitment & skeg alignment',
      'Propeller dye-penetrant NDT, dressing & balancing',
      'A-bracket Cutless bearing extraction & hydraulic press-fit',
      'Kort nozzle inspection, rudder palm hot-work & rigging',
      'DH-36 hull plating, weld build-up & structural steelwork',
    ],
    categories: ['Drydocking', 'Propulsion & Shafting', 'Hull & Steel Renewal'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17_5c3172b5.jpeg',
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17_5c3172b5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.13_72b377fb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.35.39_e11cbc9d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.17_5b05ab67.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.29_39f51118.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__3__14b66a72.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__2__07c3ac72.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28__1__1f039a89.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28_19e63a21.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.47_8e7854f1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__1__e5dab229.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__2__e8008068.jpeg',
    ],
    icon: Wrench,
  },
  {
    id: 'vessel-maintenance',
    title: 'Vessel Maintenance',
    shortDescription: 'Planned preventive overhauls for bearings, pumps, gears, and coolers.',
    description:
      'Disciplined preventive and corrective maintenance programs covering engine-room auxiliaries, shaft bearings, split-case centrifugal pumps, gear shafts, and shell-and-tube heat exchangers.',
    detailedDescription: [
      'Unscheduled downtime in Gulf of Guinea operations erodes charter reliability. PAK Engineering Ltd delivers planned maintenance interventions tailored to OEM running-hour intervals and class survey calendars.',
      'We overhaul double-suction centrifugal pumps, inspect and re-grease SKF toroidal shaft bearings, re-machine split bronze bearing shells, and execute full shell-and-tube heat exchanger descaling, epoxy tube-sheet restoration, and hydro-testing.',
    ],
    keyFeatures: [
      'Shell-and-tube heat exchanger descaling & 10-bar hydro-test',
      'SKF intermediate shaft bearing inspection & lubrication',
      'Double-suction centrifugal pump & mechanical seal rebuilds',
      'Pinion gear shaft weld cladding & dial-indicator truing',
      'Custom split bronze bearing shell machining & dowelling',
      'Scheduled drydock & alongside preventive servicing',
    ],
    categories: ['Heat Exchangers', 'Rotating Machinery', 'Bearing Systems'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04_e20079f3.jpeg',
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04_e20079f3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03_c62d453e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.32.55_bbd51364.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.19_aabf07db.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44__2__f7e52f18.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46__2__8def0fa7.jpeg',
    ],
    icon: Settings,
  },
  {
    id: 'ship-vessel-building',
    title: 'Ship & Vessel Building',
    shortDescription: 'Custom coastal barges, tugboats, workboats, and aluminum patrol craft.',
    description:
      'End-to-end naval fabrication, slipway construction, hull outfitting, and sea trial commissioning for steel and marine-grade aluminum workboats built for West African operating conditions.',
    detailedDescription: [
      'Leveraging Naval Dockyard slipways and certified marine fabrication bays, PAK Engineering Ltd manages structural lofting, hull block assembly, piping outfitting, and propulsion installation for purpose-built coastal craft.',
      'Each new-build program integrates owner specification reviews, stability verification, machinery commissioning, and comprehensive documentation packages to deliver durable, maintainable fleet assets.',
    ],
    keyFeatures: [
      'Steel cargo barges, pushers & utility workboats',
      'Marine-grade aluminum patrol & pilot launches',
      'Hull block fabrication, outfitting & coating systems',
      'Shafting, rudder & Kort nozzle installation',
      'Electrical, piping & deck machinery integration',
      'Inclining checks & sea trial commissioning',
    ],
    categories: ['New Builds', 'Slipway Fabrication', 'Outfitting'],
    image: '/images/ndl_shipbuilding_slipway.webp',
    images: [
      '/images/ndl_shipbuilding_slipway.webp',
      '/images/ndl_graving_dock_lagos.webp',
      '/images/vessel_pilot_boat.webp',
      '/images/vessel_hopper_dredger.webp',
    ],
    icon: Hammer,
  },
  {
    id: 'marine-engineering-consultancy',
    title: 'Marine Engineering Consultancy',
    shortDescription: 'Drydock work-list planning, class liaison, and superintendent support.',
    description:
      'Independent technical advisory covering drydock specification drafting, hull and machinery failure diagnostics, class survey readiness, and shipyard owner-representative supervision in Lagos.',
    detailedDescription: [
      'Our senior marine engineers bridge the gap between vessel owners, charterers, and shipyard workshops—translating defect reports into clear, itemized scopes of work with realistic cost and critical-path timelines.',
      'We oversee hull gauging campaigns, welding quality audits, machinery alignment reports, and post-repair sea trial sign-offs to protect asset integrity and operational uptime.',
    ],
    keyFeatures: [
      'Drydock repair specification (SOW) & budget preparation',
      'Owner-representative shipyard supervision',
      'IACS classification survey coordination (LR, BV, ABS, DNV, RINA)',
      'Failure root-cause analysis for propulsion & auxiliaries',
      'Retrofit feasibility & life-extension assessments',
      'Contractor quality, HSE & milestone verification',
    ],
    categories: ['Advisory', 'Project Management', 'Class Liaison'],
    image: '/images/v2_ng_marine_engineer_1786695145035.webp',
    images: [
      '/images/v2_ng_marine_engineer_1786695145035.webp',
      '/images/ndl_osv_drydock_lagos.webp',
      '/images/ndl_graving_dock_lagos.webp',
    ],
    icon: Compass,
  },
  {
    id: 'vessel-inspection',
    title: 'Vessel Inspection & Surveys',
    shortDescription: 'Condition surveys, dye-penetrant NDT, and pre-purchase diagnostics.',
    description:
      'Thorough onboard and drydock inspections including dye-penetrant propeller NDT, rudder and anode condition audits, ultrasonic hull checks, and pre-purchase engineering appraisals.',
    detailedDescription: [
      'Before committing capital to a vessel acquisition or drydocking slot, owners rely on objective technical evidence. Our survey teams document structural wastage, propulsion wear, tank integrity, and machinery readiness with photographic proof.',
      'In drydock, we carry out dye-penetrant crack testing on bronze propellers, clearance verification on rudder stocks and Cutless bearings, and visual inspections of sacrificial anodes and submerged appendages.',
    ],
    keyFeatures: [
      'Pre-purchase & on/off-hire condition surveys',
      'Dye-penetrant NDT crack inspection on propellers & shafts',
      'Rudder, skeg, Cutless bearing & anode condition audits',
      'Ultrasonic hull & tank structural assessment',
      'Engine-room machinery & auxiliary performance checks',
      'Photographic defect logs with repair cost guidance',
    ],
    categories: ['NDT Inspection', 'Condition Surveys', 'Pre-Purchase'],
    image: '/images/v2_ng_marine_inspection_1786695179278.webp',
    images: [
      '/images/v2_ng_marine_inspection_1786695179278.webp',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.24__1__bbd00f7c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17__1__b54b835a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45_fcf39906.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__1__4d45ae7a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__2__f4a3158f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__1__b92efeb0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__2__07f77270.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27_ce1c4855.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__3__3507d565.jpeg',
    ],
    icon: ClipboardCheck,
  },
  {
    id: 'vessel-purchase-acquisition',
    title: 'Vessel Purchase & Acquisition',
    shortDescription: 'Technical sourcing, valuation support, and marine equipment procurement.',
    description:
      'End-to-end technical vetting and procurement support for operators acquiring tugboats, OSVs, cargo barges, product tankers, or critical replacement marine machinery across West Africa.',
    detailedDescription: [
      'Acquiring a commercial vessel requires harmonizing operational fitness, flag and class compliance, and future drydocking expenditure. We evaluate candidate hulls, verify maintenance histories, and inspect machinery prior to closing.',
      'We also source genuine marine spare parts, bearings, mechanical seals, sacrificial anodes, and propulsion assemblies to shorten lead times during urgent drydock turnarounds.',
    ],
    keyFeatures: [
      'Candidate vessel technical screening & shortlisting',
      'Pre-acquisition dockyard & afloat inspection',
      'Estimated remaining lifecycle & refit budgeting',
      'Flag, class & statutory document verification',
      'Genuine marine machinery & spare-parts sourcing',
      'Post-purchase reactivation & Lagos handover support',
    ],
    categories: ['Fleet Acquisition', 'Marine Procurement', 'Handover'],
    image: '/images/v2_ng_vessel_acquisition_1786695204400.webp',
    images: [
      '/images/v2_ng_vessel_acquisition_1786695204400.webp',
      '/images/v2_ng_marine_equipment_1786695240939.webp',
      '/images/ndl_cargo_ship_berth.webp',
    ],
    icon: ShoppingCart,
  },
  {
    id: 'electroplating-corrosion-control',
    title: 'Electroplating & Corrosion Control',
    shortDescription: 'Sacrificial zinc anode renewal, shaft cladding, and galvanic protection.',
    description:
      'Precision marine corrosion mitigation combining workshop electroplating, sacrificial zinc anode installation on rudders and stern frames, and protective surface finishes for harsh tropical waters.',
    detailedDescription: [
      'Warm, high-salinity West African waters accelerate galvanic wastage on propellers, rudders, sea chests, and underwater hull fittings. PAK Engineering Ltd protects submerged assets with systematic cathodic protection renewals and industrial surface finishing.',
      'During drydocking, we inspect wasted zinc anodes, grind and prime mounting zones, weld fresh marine-grade anodes across rudder blades and stern skegs, and recondition corroded metal hardware inside our electroplating bay.',
    ],
    keyFeatures: [
      'Sacrificial zinc anode fabrication & rudder installation',
      'Galvanic wastage audit across hull, skeg & sea chests',
      'Industrial electroplating & anti-corrosion surface recovery',
      'Protective epoxy coatings on heat-exchanger tube sheets',
      'Bronze & stainless component cleaning and passivation',
      'Long-life salt-water resistance verification',
    ],
    categories: ['Cathodic Protection', 'Surface Finishing', 'Anodes'],
    image: '/images/ndl_electroplating_workshop.webp',
    images: [
      '/images/ndl_electroplating_workshop.webp',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__2__c03f47ad.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__1__4d45ae7a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03__1__fc2573fb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26_ee339488.jpeg',
    ],
    icon: ShieldCheck,
  },
  {
    id: 'hull-blasting-painting',
    title: 'Hull Blasting & Marine Painting',
    shortDescription: 'Hydro-washing, red-oxide priming, and anti-fouling coating systems.',
    description:
      'Full underwater and topside hull surface preparation, abrasive grit blasting, red-oxide anti-corrosive priming, draft mark reinstatement, and multi-coat marine anti-fouling application.',
    detailedDescription: [
      'Proper hull preservation extends drydocking intervals and reduces fuel burn by keeping underwater surfaces smooth and free of marine growth. Our drydock painting crews prepare steel surfaces under controlled moisture and cleanliness checks.',
      'We renew hull bottom coats, boot-top stripes, stern frames, rudder blades, Kort nozzles, deck access flanges, and clear 3M–6M draft markings to operator and class specifications.',
    ],
    keyFeatures: [
      'High-pressure fresh-water washing & marine growth removal',
      'Localized grit blasting & mechanical power-tool prep',
      'Red-oxide & high-build epoxy primer application',
      'Self-polishing anti-fouling bottom coating systems',
      'Deck flange, hatch coaming & stern draft-mark painting',
      'Wet/dry film thickness inspection before undocking',
    ],
    categories: ['Surface Prep', 'Anti-Fouling', 'Coatings'],
    image: '/images/ndl_hull_repair_drydock.webp',
    images: [
      '/images/ndl_hull_repair_drydock.webp',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45_fcf39906.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.21_7d881230.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.31_673f3336.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.19_2c5ec65d.jpeg',
    ],
    icon: Paintbrush,
  },
  {
    id: 'tank-cleaning-gas-freeing',
    title: 'Tank Cleaning & Gas-Freeing',
    shortDescription: 'Confined-space tank cleaning, manhole renewal, and ullage hatch service.',
    description:
      'Safe confined-space entry, sediment and sludge removal, ventilation and gas-freeing, oval manhole cover reconditioning, stud cleaning, and dogged ullage hatch gasket restoration.',
    detailedDescription: [
      'Hot-work and statutory internal tank inspections require spotless, gas-free compartments and dependable watertight closures. PAK Engineering Ltd prepares ballast, fuel, cargo, and void tanks for safe entry and surveyor acceptance.',
      'Our deck technicians open oval manholes and circular ullage hatches, clean corroded perimeter studs, prime surrounding deck plates in red oxide, install fresh marine gaskets, and pressure/hose-test seals prior to sailing.',
    ],
    keyFeatures: [
      'Ballast, fuel oil & cargo tank sludge removal',
      'Confined-space ventilation & gas-freeing preparation',
      'Oval manhole cover removal, descaling & gasket renewal',
      'Ullage hatch flange priming & stud/dog reconditioning',
      'Internal steel ladder & compartment inspection access',
      'Watertight closure verification & pressure testing',
    ],
    categories: ['Confined Space', 'Tank Access', 'Gas-Freeing'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18_eb9537a0.jpeg',
    images: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18_eb9537a0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.19_2c5ec65d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__1__d1b918e0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__2__7b58b1ce.jpeg',
    ],
    icon: Droplets,
  },
];
