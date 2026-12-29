import type { LucideIcon } from 'lucide-react';
import {
  Ship,
  Anchor,
  Compass,
  Navigation,
  Shield,
  LifeBuoy,
} from 'lucide-react';

export interface VesselCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: LucideIcon;
  types: string[];
  keyServices: string[];
}

export const vesselCategories: VesselCategory[] = [
  {
    id: 'ocean-commercial-ships',
    title: 'Ocean & Commercial Ships',
    subtitle: 'Dry Cargo · General Freight · Container',
    description:
      'Scheduled drydocking, hull steel renewal, tail shaft alignment, auxiliary machinery overhaul, and IACS class survey support for coastal and ocean-going commercial vessels calling Lagos.',
    image: '/images/ndl_cargo_ship_berth.webp',
    icon: Ship,
    types: [
      'General Cargo Vessels',
      'Coastal Feeders',
      'Bulk Carriers',
      'Roll-on / Roll-off Ships',
    ],
    keyServices: [
      'Drydock hull plate renewal & NDT gauging',
      'Tail shaft withdrawal & Cutless bearing fitment',
      'Shell-and-tube heat exchanger overhauls',
      'Rudder stock & steering gear refurbishment',
    ],
  },
  {
    id: 'offshore-support-vessels',
    title: 'Offshore Support Vessels (OSV)',
    subtitle: 'PSV · AHTS · Crew & Security',
    description:
      'Rapid-turnaround propulsion, deck machinery, hull coating, and planned maintenance interventions supporting offshore oil & gas fleets across the Gulf of Guinea.',
    image: '/images/vessel_offshore_support.webp',
    icon: Anchor,
    types: [
      'Platform Supply Vessels (PSV)',
      'Anchor Handling Tugs (AHTS)',
      'Fast Crew Boats',
      'Multi-Purpose Support Vessels',
    ],
    keyServices: [
      'Twin-screw propeller NDT & blade dressing',
      'Centrifugal pump & mechanical seal rebuilds',
      'Pinion gear shaft weld cladding & machining',
      'Sacrificial zinc anode renewal & blasting',
    ],
  },
  {
    id: 'tankers-product-carriers',
    title: 'Tankers & Product Carriers',
    subtitle: 'Coastal Product · Chemical · Bunkering',
    description:
      'Confined-space tank cleaning, gas-freeing, oval manhole and ullage hatch gasket renewal, pipeline valve servicing, and statutory corrosion control for tanker operators.',
    image: '/images/vessel_tanker_commercial.webp',
    icon: Shield,
    types: [
      'Product Tankers',
      'Bunkering Barges',
      'Coastal Oil Tankers',
      'Offshore Supply Tankers',
    ],
    keyServices: [
      'Tank cleaning, sludge removal & gas-freeing',
      'Manhole cover & ullage hatch gasket renewal',
      'Hull hydro-washing, priming & anti-fouling',
      'Pre-purchase & condition inspection surveys',
    ],
  },
  {
    id: 'tugboats-workboats',
    title: 'Tugboats & Harbour Workboats',
    subtitle: 'Escort · Kort Nozzle · Pusher Tugs',
    description:
      'Kort nozzle inspection, rudder blade rigging and hot-work, SKF shaft bearing servicing, fendering maintenance, and drydock hull preservation for heavy-duty harbour tugs.',
    image: '/images/ndl_tug_drydock_lagos.webp',
    icon: Navigation,
    types: [
      'Twin Kort-Nozzle Tugs',
      'Azimuth Stern Drive Tugs',
      'River Pusher Tugs',
      'Mooring & Utility Launches',
    ],
    keyServices: [
      'Kort nozzle repair & rudder palm hot-work',
      'Shaft straightening & lathe journal truing',
      'Bow fendering & thruster tunnel upkeep',
      'Anti-corrosive & anti-fouling bottom coatings',
    ],
  },
  {
    id: 'dredgers-barges',
    title: 'Dredgers & Cargo Barges',
    subtitle: 'Hopper Dredgers · Flat-Top · Hopper Barges',
    description:
      'Heavy-gauge structural steel fabrication, wear-resistant dredging piping, gearbox and winch shaft reclamation, and slipway construction for coastal and inland waterway fleets.',
    image: '/images/vessel_hopper_dredger.webp',
    icon: Compass,
    types: [
      'Trailing Suction Hopper Dredgers',
      'Flat-Top Cargo Barges',
      'Deck Equipment Barges',
      'Spud & Crane Barges',
    ],
    keyServices: [
      'DH-36 hull bottom & side plate renewal',
      'Winch gearbox pinion & bronze shell rebuild',
      'Dredge pump wear-ring & rotor reclamation',
      'Slipway fabrication & new-build outfitting',
    ],
  },
  {
    id: 'pilot-boats-yachts',
    title: 'Pilot Boats, Patrol Craft & Yachts',
    subtitle: 'Aluminum Launches · High-Speed Craft · Yachts',
    description:
      'Precision marine-grade aluminum construction, crane-assisted hull lifts, propulsion shafting alignment, Cutless bearing renewal, and protective topside finishing.',
    image: '/images/vessel_pilot_boat.webp',
    icon: LifeBuoy,
    types: [
      'Pilot & Boarding Launches',
      'Coastal Patrol Craft',
      'Executive Motor Yachts',
      'Passenger Water Ferries',
    ],
    keyServices: [
      'A-bracket Cutless bearing extraction & press-fit',
      'Aluminum patrol boat fabrication & outfitting',
      'Propeller balancing & dye-penetrant NDT',
      'Crane lift haul-out & hull preservation refit',
    ],
  },
];
