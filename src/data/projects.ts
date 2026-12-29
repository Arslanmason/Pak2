export type ProjectCategory =
  | 'All Repairs'
  | 'Machinery & Propulsion'
  | 'Hull & Steel Renewal'
  | 'Vessel Repair'
  | 'Drydock & Coating'
  | 'Emergency Rapid Response';

export const projectCategories: ProjectCategory[] = [
  'All Repairs',
  'Machinery & Propulsion',
  'Hull & Steel Renewal',
  'Vessel Repair',
  'Drydock & Coating',
  'Emergency Rapid Response',
];

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectSpecs {
  classSociety: string;
  turnaroundTime: string;
  dockyardLocation: string;
  steelGrade?: string;
  shaftTolerance?: string;
  coatingSpecification?: string;
  propulsionType?: string;
  dwtTonnage?: string;
  operatingPressure?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  vesselName: string;
  vesselType: string;
  category: Exclude<ProjectCategory, 'All Repairs'>;
  badge: string;
  location: string;
  completionDate: string;
  image: string;
  secondaryImages?: string[];
  imageCaptions?: string[];
  shortDescription: string;
  problemStatement: string;
  engineeringIntervention: string;
  technicalDescription: string;
  scopeOfWork: string[];
  metrics: ProjectMetric[];
  specs: ProjectSpecs;
  outcomes: string[];
}

export const mockProjects: ProjectItem[] = [
  {
    id: 'proj-shaft-machining-01',
    title: 'Propeller Tail Shaft Withdrawal, Lathe Truing & SKF Bearing Overhaul',
    vesselName: 'MV Gulf Meridian (Representative)',
    vesselType: 'Offshore Support Vessel',
    category: 'Machinery & Propulsion',
    badge: 'Shaft Line & Bearings',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17_5c3172b5.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.13_72b377fb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.14_dc5b3840.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.23_7cc84da2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.24_817ca18a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.32.55_bbd51364.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.32.56_c040ac69.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.33.00_48f63029.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.33.00__1__06ab0c70.jpeg',
    ],
    imageCaptions: [
      'Starboard tail shaft rigged with lifting slings and chain blocks beneath the stern hull during drydock extraction.',
      'Long tail shaft supported inside heavy-duty steady rest on the center lathe for runout verification and journal turning.',
      'Alternate workshop view showing machinists monitoring tail shaft turning inside the steady-rest housing.',
      'Workshop lathe inspection verifying straightness along the machined marine propeller shaft.',
      'Close-up of freshly machined threaded tail shaft end coated with white developer for dye-penetrant crack inspection.',
      'SKF C 2226 K Sweden spherical/toroidal roller shaft bearing cleaned, inspected, and packed with fresh blue marine grease.',
      'Intermediate shaft bearing outer race examined for pitting, flaking, and contact marks before reassembly.',
      'Reassembled intermediate shaft bearing seated inside the lower pillow-block housing beside the deck guard.',
      'Side verification angle confirming brass sleeve clearance, oil seal seating, and aligned bearing cap geometry.',
    ],
    shortDescription:
      'Complete tail shaft withdrawal in drydock, precision center-lathe journal machining, threaded end NDT, and SKF C 2226 K intermediate shaft bearing servicing.',
    problemStatement:
      'Elevated stern-tube vibration and abnormal bearing temperatures indicated shaft runout and degraded intermediate roller bearing lubrication during coastal operations.',
    engineeringIntervention:
      'Withdrew the starboard tail shaft under rigged chain blocks, verified straightness and thread integrity on the center lathe, and inspected/re-greased the SKF C 2226 K shaft bearing assembly.',
    technicalDescription:
      'Work progressed from under-hull rigging and stern-tube extraction through workshop turning with steady-rest support, NDT dye-penetrant checking of the shaft end threads, and pillow-block bearing reassembly with fresh marine EP grease.',
    scopeOfWork: [
      'Rig and extract tail shaft from stern tube using certified chain blocks and webbing slings',
      'Mount shaft in heavy center lathe with steady rest to record TIR runout along journals',
      'Skim threaded end and apply dye-penetrant crack testing across stress-concentration roots',
      'Strip intermediate shaft bearing housing and inspect SKF C 2226 K raceways and rollers',
      'Flush housing, verify sleeve clearances, repack with marine grease, and reinstall guards',
    ],
    metrics: [
      { label: 'Bearing Code', value: 'SKF C 2226 K', detail: 'Sweden series roller bearing' },
      { label: 'Shaft Prep', value: 'NDT Verified', detail: 'Threaded end crack-checked' },
      { label: 'Runout Control', value: '< 0.05 mm', detail: 'Indicative lathe target' },
      { label: 'Turnaround', value: '5–8 Days', detail: 'Drydock extraction to refit' },
    ],
    specs: {
      classSociety: 'BV / ABS Aligned',
      turnaroundTime: '5–8 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      shaftTolerance: 'TIR ≤ 0.05 mm target',
      propulsionType: 'Twin-Screw Fixed Pitch',
      dwtTonnage: '1,500–3,500 DWT',
    },
    outcomes: [
      'Smooth, vibration-free shaft rotation verified prior to undocking',
      'Confirmed crack-free tail shaft threads and clean bearing journal surfaces',
      'Documented SKF bearing inspection and re-greasing record for class review',
    ],
  },
  {
    id: 'proj-pinion-gear-shaft-02',
    title: 'Pinion Gear Shaft Weld Cladding, Lathe Truing & Bronze Bearing Shells',
    vesselName: 'MT / Dredger Drive Assembly (Representative)',
    vesselType: 'Marine Gearbox / Dredge Winch',
    category: 'Machinery & Propulsion',
    badge: 'Precision Machining',
    location: 'PAK Heavy Machine Shop, Lagos',
    completionDate: 'Workshop Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44_818f7fb1.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.43_62497643.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.47_f1a4ecf1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46_c459c7d8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.47__1__d1381c88.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.45_da563b13.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46__2__8def0fa7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46__1__d8784db8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44__1__db364b5f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44__2__f7e52f18.jpeg',
    ],
    imageCaptions: [
      'Complete pinion gear shaft, split bearing cap, and keyed coupling hub staged on wooden pallet after extraction.',
      'Close-up of heavily scored journal surface and worn keyway edge on the incoming pinion gear shaft.',
      'Severely worn bronze split bearing shell halves showing oil-groove loss and wiped contact faces after removal.',
      'Multi-pass weld build-up cladding applied to restore worn journal diameter prior to stress relief and finish turning.',
      'Controlled thermal conditioning and straightening preparation on the pinion gear shaft journal.',
      'Pinion gear shaft chucked inside 4-jaw independent lathe chuck with surface gauge checking concentricity.',
      'Machinist inspecting journal runout and alignment across the weld-clad bearing seat on the center lathe.',
      'Weld-repaired keyed coupling hub mounted in the lathe chuck for precision facing and bore cleanup.',
      'Worn bronze bearing shell stacked beside the newly machined replacement flanged bronze bushing for comparison.',
      'Pair of newly machined split bronze bearing shells with brass locating dowels and oil grooves alongside the old shells.',
    ],
    shortDescription:
      'Full workshop reclamation of a scored marine pinion gear shaft and keyed coupling hub with weld cladding, lathe truing, and newly machined split bronze bearing shells.',
    problemStatement:
      'Severe lubrication starvation caused deep scoring across the pinion gear journal, wiped out the bronze split bearing shells, and damaged the adjacent coupling hub interface.',
    engineeringIntervention:
      'Rebuilt the worn journal and coupling hub with controlled weld cladding, trued both components in a 4-jaw heavy lathe chuck, and machined brand-new split bronze bearing shells complete with locating dowels and oil grooves.',
    technicalDescription:
      'Instead of facing months of OEM lead time for a forged gear shaft, the assembly was stripped, weld-cladded, thermally conditioned, precision-turned back to nominal running clearance, and fitted with matched flanged bronze half-bearings.',
    scopeOfWork: [
      'Strip pinion gear shaft, keyed coupling hub, and damaged bronze half-bearings',
      'Clean and inspect gear teeth flank profile, keyways, and scored bearing journal',
      'Perform multi-pass weld build-up cladding on journal and coupling hub collar',
      'Conduct thermal conditioning and clock shaft concentricity in 4-jaw lathe chuck',
      'Finish-turn journal and bore/face coupling hub to matched running tolerance',
      'Machine new flanged split bronze bearing shells with dowel pins and lube grooves',
    ],
    metrics: [
      { label: 'Journal Recovery', value: 'Weld Clad', detail: 'Turned to nominal OD' },
      { label: 'Bearings', value: 'New Bronze', detail: 'Matched split flanged pair' },
      { label: 'Coupling Hub', value: 'Bored & Faced', detail: 'Keyed bore restored' },
      { label: 'Lead-Time Saved', value: '6–10 Weeks', detail: 'vs. overseas OEM forging' },
    ],
    specs: {
      classSociety: 'Owner / Class Survey Ready',
      turnaroundTime: '4–7 Days',
      dockyardLocation: 'PAK Heavy Machine Shop, Lagos',
      shaftTolerance: 'Precision 4-jaw dial truing',
      steelGrade: 'Alloy Gear Steel + Cast Bronze',
    },
    outcomes: [
      'Restored full torque transmission across gear shaft and keyed coupling hub',
      'Eliminated excessive radial play with precision-matched flanged bronze shells',
      'Avoided prolonged vessel downtime caused by imported spare lead times',
    ],
  },
  {
    id: 'proj-centrifugal-pump-03',
    title: 'Double-Suction Centrifugal Pump Rotor, Wear Ring & Mechanical Seal Rebuild',
    vesselName: 'Engine Room Cooling / Ballast Pump (Representative)',
    vesselType: 'Commercial Cargo / Tanker Auxiliary',
    category: 'Machinery & Propulsion',
    badge: 'Pump Overhaul',
    location: 'PAK Mechanical Workshop, Lagos',
    completionDate: 'Auxiliary Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__1__2a994edb.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.19_aabf07db.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20_9cdcdf2f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__2__02fa0c23.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__3__52b4609d.jpeg',
    ],
    imageCaptions: [
      'Horizontal split-case centrifugal pump lower casing opened to expose twin bronze impellers and internal volute erosion.',
      'Extracted pump rotor assembly showing double-suction impellers, keyed drive shaft, and bearing journals.',
      'Close-up of corroded mechanical seal spring, retaining collar, and worn bronze wear ring requiring renewal.',
      'Inspection of pitted double-suction bronze impeller shrouds, balance rings, and radial wear clearances.',
      'Close-up of scored bronze shaft sleeve and slotted bearing locknut seated at the split-case casing flange.',
    ],
    shortDescription:
      'Teardown, impeller inspection, bronze wear-ring clearance check, shaft sleeve restoration, and mechanical seal overhaul on a horizontal split-case marine centrifugal pump.',
    problemStatement:
      'Declining discharge head and persistent gland leakage signaled internal recirculation across worn bronze wear rings, shaft sleeve grooving, and a seized mechanical seal spring.',
    engineeringIntervention:
      'Opened the horizontal split-case volute, extracted the complete rotor shaft assembly, documented pitting and sleeve wear, and prepared precision wear-ring, sleeve, and mechanical seal renewals.',
    technicalDescription:
      'Every wet-end interface—including dual-entry impeller shrouds, shaft keyways, bronze sleeves, locknuts, and casing landing faces—was cleaned and gauged to restore factory differential pressure.',
    scopeOfWork: [
      'Uncouple pump, lift upper split-case cover, and extract twin-impeller rotor assembly',
      'Inspect double-suction bronze impellers for cavitation pitting and shroud wear',
      'Remove seized mechanical seal spring assembly and gauge bronze wear-ring clearances',
      'Skim or renew grooved bronze shaft sleeves and slotted retaining locknuts',
      'Clean volute casing joint faces, assemble new seal kit, and pressure-test',
    ],
    metrics: [
      { label: 'Pump Type', value: 'Split-Case', detail: 'Double-suction bronze rotor' },
      { label: 'Sealing', value: 'Mech Seal', detail: 'Spring & collar renewed' },
      { label: 'Clearances', value: 'Restored', detail: 'Bronze wear rings & sleeves' },
      { label: 'Turnaround', value: '2–4 Days', detail: 'Teardown to test bench' },
    ],
    specs: {
      classSociety: 'ABS / LR Aligned',
      turnaroundTime: '2–4 Days',
      dockyardLocation: 'PAK Mechanical Workshop, Lagos',
      operatingPressure: 'Hydro-verified post-assembly',
      propulsionType: 'Engine Room Cooling / Ballast',
    },
    outcomes: [
      'Eliminated mechanical seal leakage and stabilized bearing housing temperatures',
      'Recovered rated suction lift and discharge head efficiency',
      'Extended pump overhaul interval for tropical seawater duty',
    ],
  },
  {
    id: 'proj-heat-exchanger-10',
    title: 'Shell-and-Tube Heat Exchanger Descaling, Tube-Sheet Epoxy & 10-Bar Hydro-Test',
    vesselName: 'Main Engine Cooling System (Representative)',
    vesselType: 'OSV / Commercial Cargo',
    category: 'Machinery & Propulsion',
    badge: 'Heat Exchangers',
    location: 'PAK Mechanical Workshop, Lagos',
    completionDate: 'Overhaul Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04_e20079f3.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03_c62d453e.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03__1__fc2573fb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__1__937b0790.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__2__a723b74a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__3__9c4a65c4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.05_0cd21d47.jpeg',
    ],
    imageCaptions: [
      'Cleaned shell-and-tube marine heat exchanger core prepared for epoxy tube-sheet restoration and hydrostatic testing.',
      'Marine cooler tube bundle removed and opened for inspection of marine scale, silt, and galvanic fouling.',
      'Close-up of end cover and sacrificial zinc anode corrosion condition inside the saltwater waterbox.',
      'Internal tube-sheet cleaning and individual copper-nickel tube bore rodding to clear marine deposits.',
      'Protective marine epoxy barrier coating applied to restored tube-sheet face and waterbox flange.',
      'Heat exchanger shell fitted with test blind flanges for pressurized leak-checking.',
      'Hydrostatic pressure test verification confirming leak-free tube joints prior to engine-room refit.',
    ],
    shortDescription:
      'Complete chemical and mechanical descaling, tube-sheet protective epoxy coating, anode replacement, and hydrostatic leak testing of marine shell-and-tube coolers.',
    problemStatement:
      'Marine fouling and tube-sheet pitting degraded cooling efficiency and elevated jacket-water and lube-oil operating temperatures.',
    engineeringIntervention:
      'Opened end covers, descaled every cooling tube, restored pitted tube sheets with marine epoxy, fitted new anodes and gaskets, and verified seal integrity under hydrostatic test pressure.',
    technicalDescription:
      'Restoring full thermal transfer capacity protects main engine cylinder liners, pistons, and turbochargers during continuous Gulf of Guinea duty.',
    scopeOfWork: [
      'Dismantle seawater end covers and inspect sacrificial anodes for wastage',
      'Mechanically rod and flush fouled cooling tubes and tube-sheet faces',
      'Apply protective epoxy coating across waterboxes and flange faces',
      'Install fresh gaskets and new marine-grade zinc anodes',
      'Perform pressurized hydrostatic test to confirm zero cross-leakage',
    ],
    metrics: [
      { label: 'Test Pressure', value: '10 Bar', detail: 'Hydrostatic leak verification' },
      { label: 'Tube Bundle', value: 'Descaled', detail: 'Full flow restored' },
      { label: 'Protection', value: 'Epoxy + Zn', detail: 'Tube-sheet barrier coat' },
      { label: 'Turnaround', value: '2–3 Days', detail: 'Cleaning to pressure sign-off' },
    ],
    specs: {
      classSociety: 'OEM / Class Aligned',
      turnaroundTime: '2–3 Days',
      dockyardLocation: 'PAK Mechanical Workshop, Lagos',
      operatingPressure: '10-bar hydro-tested',
    },
    outcomes: [
      'Restored engine cooling margins under peak tropical ambient seawater temperatures',
      'Eliminated seawater-to-freshwater cross-contamination risk',
      'Extended waterbox service life with epoxy and fresh cathodic protection',
    ],
  },
  {
    id: 'proj-rudder-stock-04',
    title: 'Twin-Screw Rudder Stock (PF/PD & STBD) Overhaul & Bronze Neck Bush Fitment',
    vesselName: 'Twin-Screw Tug / OSV (Representative)',
    vesselType: 'Tugboat / Offshore Support Vessel',
    category: 'Hull & Steel Renewal',
    badge: 'Rudder & Steering',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.35.39_e11cbc9d.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.35.38_d3898f8c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.17_5b05ab67.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.17__1__71250cad.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20_531c860c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__1__143bd8f7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__3__10164842.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__4__f8d0185c.jpeg',
    ],
    imageCaptions: [
      'Port and starboard rudder stocks staged on timber cribbing during drydock refurbishment and journal inspection.',
      'Close-up inspection of rudder stock neck bearing journal and tapered flange keyway geometry.',
      'Drydocked twin-screw stern assembly with scaffolding erected for rudder stock extraction and alignment checks.',
      'Under-hull view of rudder blade, skeg pintle area, and propeller aperture during drydock rigging.',
      'Close-up of rudder stock mounting palm and coupling bolt ring prepared for refitment.',
      'Technician checking steering alignment tolerances beneath the stern overhang.',
      'Marine engineer on drydock floor during active stern scaffolding and welding operations.',
      'Wide view of twin-screw stern drydock repairs with technicians servicing both rudder blades and performing arc welding.',
    ],
    shortDescription:
      'Removal, journal inspection, NDT testing, bronze neck bush fitment, and re-rigging of twin-screw port and starboard rudder stocks in drydock.',
    problemStatement:
      'Excessive rudder pintle and neck-bearing clearances contributed to steering vibration and stern-frame wear recorded during docking inspection.',
    engineeringIntervention:
      'Lowered both rudder blades onto cribbing, extracted rudder stocks, verified taper and journal integrity, fitted renewed bronze neck bushes, and realigned steering palms.',
    technicalDescription:
      'Coordinated rigging, drydock scaffolding, hot-work repairs, and precision machining ensured balanced port and starboard steering geometry ahead of undocking.',
    scopeOfWork: [
      'Erect drydock scaffolding beneath twin-screw stern overhang',
      'Rig chain blocks and lower port and starboard rudder blades safely',
      'Extract rudder stocks for dimensional and NDT inspection',
      'Fit replacement bronze neck bushes and verify running clearances',
      'Refit rudders, torque palm bolts, and test full hard-over to hard-over travel',
    ],
    metrics: [
      { label: 'Configuration', value: 'Twin-Screw', detail: 'Port & starboard stocks' },
      { label: 'Clearances', value: 'Verified', detail: 'Bronze neck bush fitment' },
      { label: 'Inspection', value: 'NDT Ready', detail: 'Crack-free stock verification' },
      { label: 'Turnaround', value: '4–6 Days', detail: 'Rigging to steering test' },
    ],
    specs: {
      classSociety: 'BV / ABS / RINA Aligned',
      turnaroundTime: '4–6 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      steelGrade: 'Marine Structural Steel + Bronze',
    },
    outcomes: [
      'Restored tight steering clearances and eliminated rudder stock knock',
      'Verified balanced twin-rudder deflection prior to sea trials',
      'Completed safe heavy rigging operations with zero incidents',
    ],
  },
  {
    id: 'proj-kort-nozzle-tug-12',
    title: 'Twin Kort-Nozzle Tug / OSV Drydocking & Rudder Palm Hot-Work',
    vesselName: 'Harbour Escort Tug (Representative)',
    vesselType: 'Kort-Nozzle Tugboat',
    category: 'Hull & Steel Renewal',
    badge: 'Kort Nozzle & Hull',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.29_39f51118.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.30_541c19e9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.30__1__f9dcf877.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.30__2__6fe962a5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.31__1__6e4003a9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.32_0d8622fa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.47_8e7854f1.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__1__e5dab229.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__2__e8008068.jpeg',
      '/images/ndl_tug_drydock_lagos.webp',
    ],
    imageCaptions: [
      'Wide stern view of a twin-screw tug in drydock fitted with shrouded Kort nozzles and scaffolding for underside inspection.',
      'Alternate full stern drydock overview highlighting twin shrouded propellers and rudder rigging.',
      'Port-side drydock angle focusing on the shrouded Kort nozzle, scaffolding access, and dock crew.',
      'Stern elevation documenting both Kort nozzles, rudder posts, and bottom hull plating.',
      'Detached rudder blade suspended on chain blocks behind the Kort nozzle exposing the upper rudder trunk flange.',
      'Technician on scaffolding performing grinding and welding work beside the suspended rudder blade.',
      'Technician grinding and polishing bronze propeller blades mounted inside the freshly painted Kort nozzle.',
      'Direct aft view inside the Kort nozzle showing the polished four-blade bronze propeller behind the rudder post.',
      'Completed grey-coated Kort nozzle assembly housing the dressed and polished four-blade propeller.',
      'Harbour tug resting securely on drydock keel blocks during scheduled hull and nozzle renewal in Lagos.',
    ],
    shortDescription:
      'Full drydocking inspection of twin Kort nozzles, rudder palm rigging and hot-work, propeller tip-clearance checks, and blade dressing.',
    problemStatement:
      'Cavitation wear inside the Kort nozzle rings and eroded rudder palm seals reduced bollard-pull efficiency during heavy escort duties.',
    engineeringIntervention:
      'Dropped rudders behind both nozzles, executed hot-work and coating prep on rudder palms and nozzle interiors, dressed and polished all bronze propeller blades, and verified tip clearances.',
    technicalDescription:
      'Combining nozzle inner-ring surface recovery with smooth propeller blade polishing restores thrust efficiency and reduces vibration across bollard-pull regimes.',
    scopeOfWork: [
      'Drydock tug on keel blocks and erect twin-nozzle scaffolding',
      'Detach and suspend rudder blades to expose rudder trunk flanges',
      'Carry out weld repairs, grinding, and epoxy priming inside Kort nozzles',
      'Dress and polish four-blade bronze propellers in situ',
      'Apply anti-fouling and protective coatings prior to flood-up',
    ],
    metrics: [
      { label: 'Shrouds', value: 'Twin Nozzle', detail: 'Coated & cleared' },
      { label: 'Propellers', value: '4-Blade CPP', detail: 'Dressed & polished' },
      { label: 'Hot-Work', value: 'Completed', detail: 'Rudder palm & skeg' },
      { label: 'Turnaround', value: '6–10 Days', detail: 'Docking to undock' },
    ],
    specs: {
      classSociety: 'BV / ABS / DNV Aligned',
      turnaroundTime: '6–10 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      propulsionType: 'Twin Kort-Nozzle Shrouded',
    },
    outcomes: [
      'Restored smooth nozzle hydrodynamics and polished propeller blade finish',
      'Protected stern appendages with multi-coat marine epoxy and anti-fouling',
      'Returned escort tug to harbour duty on schedule',
    ],
  },
  {
    id: 'proj-propeller-ndt-05',
    title: '4-Blade Bronze Propeller NDT, Blade Dressing & Sacrificial Anode Renewal',
    vesselName: 'Commercial OSV / Cargo Vessel (Representative)',
    vesselType: 'Offshore Support Vessel',
    category: 'Vessel Repair',
    badge: 'NDT & Anodes',
    location: 'PAK Workshop & Drydock, Lagos',
    completionDate: 'Inspection Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__1__b92efeb0.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__2__07f77270.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__3__3507d565.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27_ce1c4855.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.24__1__bbd00f7c.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17__1__b54b835a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45_fcf39906.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__1__4d45ae7a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__2__c03f47ad.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__2__f4a3158f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26_ee339488.jpeg',
    ],
    imageCaptions: [
      'Four-blade bronze marine propeller (OUTER blade marked) undergoing dye-penetrant NDT crack testing with white developer.',
      'Inner blade side of four-blade bronze propeller treated with red penetrant and developer for root-fillet crack inspection.',
      'Gloved technician applying a calibrated Magnaflux magnetic yoke during MPI crack testing on a marine shaft journal.',
      'Technician spraying white NDT developer across twin rudder stocks staged on timber blocks.',
      'Propeller shaft taper and keyway cleaned for non-destructive crack inspection prior to hub fitment.',
      'Under-hull inspection documenting stern propeller, rudder condition, and sacrificial anode depletion.',
      'Rudder blade and hull plating showing fresh surface prep ahead of anode mounting and coating renewal.',
      'Sacrificial zinc anode renewal and galvanic protection check across underwater steel appendages.',
      'Replacement marine-grade zinc anodes positioned beside weathered stern rudder assembly.',
      'Close-up of removed stern-tube seal components and corroded metallic rings staged for corrosion audit.',
      'Removed flanged sleeves and corroded retaining rings laid out for dimensional verification and renewal.',
    ],
    shortDescription:
      'Dye-penetrant (DPI) and magnetic particle (MPI) non-destructive testing on bronze propellers, rudder stocks, and shafts, paired with sacrificial zinc anode replacement.',
    problemStatement:
      'Class drydocking surveys required verifiable crack-free certification across propulsion hubs, keyways, and rudder stocks alongside depleted cathodic protection renewal.',
    engineeringIntervention:
      'Conducted DPI testing on both faces of four-blade bronze propellers, calibrated Magnaflux MPI testing on shaft journals, developer checks on rudder stocks, and zinc anode replacement.',
    technicalDescription:
      'Structured NDT documentation gives shipowners and surveyors immediate photographic assurance against hidden fatigue fractures before vessels return to open-sea operations.',
    scopeOfWork: [
      'Clean and degrease bronze propeller blades, hub fillets, and shaft tapers',
      'Apply red dye penetrant and white developer to inspect outer and inner blade faces',
      'Perform calibrated magnetic particle inspection (MPI) on steel shaft journals',
      'Spray NDT developer on rudder stocks and document visual results',
      'Remove depleted zinc anodes and weld fresh marine-grade anodes onto hull and rudders',
    ],
    metrics: [
      { label: 'NDT Methods', value: 'DPI + MPI', detail: 'Calibrated Magnaflux yoke' },
      { label: 'Propeller', value: '4-Blade', detail: 'Outer & inner checked' },
      { label: 'Cathodic', value: 'Zn Renewed', detail: 'Full sacrificial array' },
      { label: 'Turnaround', value: '1–2 Days', detail: 'Test & photographic report' },
    ],
    specs: {
      classSociety: 'Surveyor Witness Ready',
      turnaroundTime: '1–2 Days',
      dockyardLocation: 'Naval Dockyard & PAK Workshop, Lagos',
      steelGrade: 'Ni-Al Bronze / Marine Steel',
    },
    outcomes: [
      'Verified crack-free propeller hubs, blade fillets, and shaft tapers',
      'Renewed galvanic protection across rudder blades and submerged stern frames',
      'Delivered clear photographic NDT records for owner technical files',
    ],
  },
  {
    id: 'proj-cutless-bearing-11',
    title: 'A-Bracket Cutless Bearing Extraction & Hydraulic Press-Fit Renewal',
    vesselName: 'Twin-Screw Patrol / Workboat (Representative)',
    vesselType: 'Patrol Craft / Executive Launch',
    category: 'Vessel Repair',
    badge: 'Cutless Bearings',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__2__07c3ac72.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__1__a49b4144.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__3__14b66a72.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28_19e63a21.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28__1__1f039a89.jpeg',
    ],
    imageCaptions: [
      'Newly fitted clean fluted rubber-lined bronze Cutless bearing inside the shaft strut A-bracket.',
      'Before-shot showing the worn, fouled fluted rubber Cutless bearing liner inside the bronze shell prior to removal.',
      'Technicians pressing the new bronze-shelled Cutless bearing into the A-bracket boss using a hydraulic jack and steel plate.',
      'Vernier caliper dimensional check across the rim of the new bronze-shelled Cutless bearing prior to installation.',
      'Top-down bore measurement verifying internal clearance of the new fluted rubber-lined bronze bearing.',
    ],
    shortDescription:
      'Removal of worn rubber-lined A-bracket Cutless bearings, precision vernier bore verification, and controlled hydraulic press-fit installation of new bronze shells.',
    problemStatement:
      'Degraded nitrile-rubber flutes inside the A-bracket bearing caused excessive shaft radial play and stern-line vibration underway.',
    engineeringIntervention:
      'Extracted the worn bearing shell, inspected the strut boss bore, verified exact OD/ID clearances using vernier calipers, and hydraulically pressed in a brand-new fluted bronze-shelled Cutless bearing.',
    technicalDescription:
      'Controlled hydraulic seating with a machined steel thrust plate preserves bearing shell concentricity and prevents scoring of the internal water-lubrication grooves.',
    scopeOfWork: [
      'Inspect and document wear inside existing fluted Cutless bearing',
      'Press out worn bronze shell and clean the A-bracket strut housing',
      'Verify new bearing outer diameter and bore clearance with vernier calipers',
      'Hydraulically press in new bronze-shelled Cutless bearing squarely',
      'Confirm locking set-screw fitment and free shaft rotation',
    ],
    metrics: [
      { label: 'Bearing Type', value: 'Fluted Bronze', detail: 'Water-lubricated rubber' },
      { label: 'Metrology', value: 'Vernier Check', detail: 'OD & bore verified' },
      { label: 'Fitment', value: 'Hydraulic Press', detail: 'Uniform seating force' },
      { label: 'Turnaround', value: '1–2 Days', detail: 'Extraction to shaft refit' },
    ],
    specs: {
      classSociety: 'Owner / Class Aligned',
      turnaroundTime: '1–2 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      shaftTolerance: 'Verified water-lubricated clearance',
    },
    outcomes: [
      'Restored quiet, low-vibration propulsion shaft support',
      'Clean fluted water-cooling channels ensure extended bearing life',
      'Verified concentric seating inside the A-bracket boss',
    ],
  },
  {
    id: 'proj-deck-hatch-tank-06',
    title: 'Deck Tank Oval Manhole, Ullage Hatch & Access Flange Restoration',
    vesselName: 'Coastal Tanker / Cargo Barge (Representative)',
    vesselType: 'Product Tanker / Deck Barge',
    category: 'Drydock & Coating',
    badge: 'Tank Access & Closures',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18_eb9537a0.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__1__d1b918e0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__2__7b58b1ce.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.19_2c5ec65d.jpeg',
      '/images/ndl_deck_repair_grinding.webp',
    ],
    imageCaptions: [
      'Opened oval tank manhole access hatch cleaned and prepped for confined-space tank entry and gasket renewal.',
      'Close-up of tank manhole perimeter studs, flange seating ring, and red-oxide deck priming.',
      'Reconditioned dogged ullage hatch cover with cleaned fasteners and fresh marine sealing gasket.',
      'Freshly primed surrounding deck plates and sealed tank access flange ready for watertight verification.',
      'Deck crew grinding and preparing corroded steel plates ahead of protective red-oxide and topcoat application.',
    ],
    shortDescription:
      'Confined-space tank entry preparation, oval manhole cover descaling, perimeter stud cleaning, gasket renewal, and red-oxide deck priming.',
    problemStatement:
      'Seized fasteners, corroded seating faces, and perished gaskets prevented watertight tank closure ahead of statutory compartment inspection.',
    engineeringIntervention:
      'Opened tank manholes and ullage hatches, freed and wire-brushed perimeter studs, primed surrounding steel decks in red oxide, fitted fresh gaskets, and checked watertight sealing.',
    technicalDescription:
      'Sound tank closures protect cargo quality, prevent water ingress into ballast and void spaces, and keep crew entries safe during confined-space surveys.',
    scopeOfWork: [
      'Ventilate and prepare ballast/cargo tanks for safe confined-space entry',
      'Remove oval manhole covers and ullage hatches; free seized studs and dogs',
      'Descale seating flanges and apply red-oxide anti-corrosive primer to deck steel',
      'Install fresh oil- and seawater-resistant marine gaskets',
      'Torque closures evenly and verify watertight seal integrity',
    ],
    metrics: [
      { label: 'Access Points', value: 'Manholes', detail: 'Oval & ullage hatches' },
      { label: 'Sealing', value: 'New Gaskets', detail: 'Watertight compression' },
      { label: 'Deck Prep', value: 'Red Oxide', detail: 'Anti-corrosive prime' },
      { label: 'Turnaround', value: '2–4 Days', detail: 'Prep to seal verification' },
    ],
    specs: {
      classSociety: 'Surveyor Entry Ready',
      turnaroundTime: '2–4 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      coatingSpecification: 'Red-oxide + deck topcoat',
    },
    outcomes: [
      'Safe, gas-free tank access delivered for statutory inspection',
      'Restored watertight integrity across deck manholes and ullage hatches',
      'Arrested localized perimeter corrosion on exposed deck steelwork',
    ],
  },
  {
    id: 'proj-drydock-hull-07',
    title: 'Graving Dock Hull Renewal, Blasting & Anti-Fouling Campaign',
    vesselName: 'MV Coastal Carrier (Representative)',
    vesselType: 'General Cargo / Tug',
    category: 'Hull & Steel Renewal',
    badge: 'Hull & Coating',
    location: 'Naval Dockyard, Victoria Island, Lagos',
    completionDate: 'Drydock Scope Profile',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.31_673f3336.jpeg',
    secondaryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.21_7d881230.jpeg',
      '/images/ndl_hull_repair_drydock.webp',
      '/images/ndl_graving_dock_lagos.webp',
      '/images/ndl_cargo_ship_berth.webp',
    ],
    imageCaptions: [
      'Vessel bow resting on concrete keel blocks in drydock showing heavy rubber fendering, bow thruster grating, and weathered bottom coating.',
      'Wide shot of drydocked twin-screw stern displaying 5M–6M draft marks and hull surface preparation scaffolding.',
      'Underwater hull surface preparation and marine anti-fouling coating works executed inside the drydock.',
      'Full graving dock basin overview supporting multi-vessel steel renewal, hull washing, and painting campaigns.',
      'Berth-side commercial cargo vessel prepared for afloat maintenance and docking transition in Lagos.',
    ],
    shortDescription:
      'High-pressure washing, marine growth removal, localized grit blasting, draft-mark reinstatement, and multi-coat anti-fouling painting in graving dock.',
    problemStatement:
      'Heavy tropical bio-fouling and localized bottom coating breakdown increased fuel consumption and exposed bare hull plates to saltwater corrosion.',
    engineeringIntervention:
      'Docked the vessel on concrete keel blocks, hydro-washed the entire underwater hull, blasted corroded patches, applied epoxy anti-corrosive primer and anti-fouling coats, and repainted draft marks.',
    technicalDescription:
      'Controlled surface preparation and specified film-thickness checks extend drydocking intervals and preserve hull speed efficiency across Gulf of Guinea routes.',
    scopeOfWork: [
      'Position vessel securely on drydock keel blocks with hull scaffolding',
      'High-pressure fresh-water wash to strip marine growth and loose paint',
      'Spot blast and prime corroded bottom and boot-top steel plates',
      'Apply specified anti-fouling bottom coats and renew stern draft marks',
      'Inspect final dry-film finish prior to graving dock flooding',
    ],
    metrics: [
      { label: 'Hull Prep', value: 'Hydro + Grit', detail: 'Bare metal spot blasting' },
      { label: 'Coating', value: 'Anti-Fouling', detail: 'Multi-coat epoxy barrier' },
      { label: 'Markings', value: '5M–6M Draft', detail: 'Freshly reinstated' },
      { label: 'Turnaround', value: '5–9 Days', detail: 'Wash to undocking' },
    ],
    specs: {
      classSociety: 'IACS Standard Prep',
      turnaroundTime: '5–9 Days',
      dockyardLocation: 'Naval Dockyard 28, Victoria Island, Lagos',
      coatingSpecification: 'Epoxy primer + self-polishing AF',
    },
    outcomes: [
      'Smooth underwater hull finish ready for fuel-efficient coastal service',
      'Renewed corrosion barrier protecting keel, rudder, and bow thruster zones',
      'Crisp, surveyor-readable stern and bow draft markings',
    ],
  },
  {
    id: 'proj-emergency-hull-08',
    title: '24/7 Emergency Afloat Defect Response & Structural Stabilization',
    vesselName: 'Rapid Response Intervention (Representative)',
    vesselType: 'Commercial Fleet Asset',
    category: 'Emergency Rapid Response',
    badge: '24/7 Rapid Response',
    location: 'Lagos Anchorage & Naval Dockyard',
    completionDate: 'On-Call Readiness Profile',
    image: '/images/v2_ng_emergency_response_1786695250616.webp',
    secondaryImages: ['/images/ndl_electroplating_workshop.webp'],
    imageCaptions: [
      'Rapid-response marine engineering team mobilizing for urgent afloat defect diagnosis and stabilization in Lagos.',
      'In-house electroplating and surface restoration bay supporting fast-turnaround replacement component recovery.',
    ],
    shortDescription:
      'Urgent mobile engineering dispatch for propulsion breakdowns, leaking seals, structural steel damage, and critical auxiliary failures at Lagos ports and anchorage.',
    problemStatement:
      'Unexpected mechanical breakdowns or hull impacts threaten charter commitments, crew safety, and port clearance schedules.',
    engineeringIntervention:
      'Mobilizes coded welders, millwrights, and diagnostic technicians directly alongside or to anchorage with portable tools, NDT gear, and fast-turnaround workshop backing.',
    technicalDescription:
      'Direct coordination with our Victoria Island machine shop shortens downtime by pairing rapid afloat triage with immediate component repair or fabrication.',
    scopeOfWork: [
      'Immediate telephone triage and mobile crew mobilization across Lagos',
      'Onboard defect isolation for engines, pumps, shafting, and steering',
      'Temporary structural stabilization and watertight integrity repairs',
      'Rapid workshop machining and protective finishing for failed hardware',
      'Handover testing and drydock follow-up planning when required',
    ],
    metrics: [
      { label: 'Availability', value: '24/7 On-Call', detail: 'Lagos ports & anchorage' },
      { label: 'Support', value: 'Mobile Crew', detail: 'Welders & millwrights' },
      { label: 'Backup', value: 'Machine Shop', detail: 'In-house fabrication' },
      { label: 'Response', value: 'Immediate', detail: 'Direct duty engineer desk' },
    ],
    specs: {
      classSociety: 'Emergency Stabilization Ready',
      turnaroundTime: 'Same-Day Mobilization',
      dockyardLocation: 'Lagos Ports / Anchorage / Naval Dockyard',
    },
    outcomes: [
      'Minimized unscheduled off-hire hours for commercial fleet operators',
      'Safe stabilization enabling vessels to proceed to dockyard or berth',
      'Direct engineering communication from triage to final sign-off',
    ],
  },
  {
    id: 'proj-yacht-refit-09',
    title: 'Executive Yacht Lift, Propulsion Tune & Hull Preservation Refit',
    vesselName: 'Private Motor Yacht (Representative)',
    vesselType: 'Executive Yacht / High-Speed Craft',
    category: 'Vessel Repair',
    badge: 'Yacht Refit',
    location: 'Victoria Island, Lagos',
    completionDate: 'Refit Scope Profile',
    image: '/images/ndl_yacht_crane_lift.webp',
    secondaryImages: ['/images/vessel_pilot_boat.webp'],
    imageCaptions: [
      'Mobile crane haul-out of a private motor yacht for underwater hull inspection, propeller servicing, and coating renewal.',
      'High-speed pilot/patrol launch hull profile showcasing precision marine aluminum construction and propulsion integration.',
    ],
    shortDescription:
      'Crane-assisted yacht haul-out, shaft and Cutless bearing inspection, propeller balancing, hull polishing, and anti-fouling protection.',
    problemStatement:
      'Annual tropical water exposure led to underwater growth buildup, minor running-gear vibration, and depleted sacrificial anodes.',
    engineeringIntervention:
      'Executed controlled sling-lift haul-out, inspected running gear and hull fittings, serviced Cutless bearings and anodes, polished topsides, and applied fresh anti-fouling.',
    technicalDescription:
      'Careful rigging, clean protective finishing, and precise propulsion checks preserve both performance and aesthetics on high-speed private and utility craft.',
    scopeOfWork: [
      'Rig spreader beams and perform controlled crane haul-out onto yard cradles',
      'Inspect propellers, shafts, struts, rudders, and thru-hull sea valves',
      'Renew sacrificial anodes and Cutless bearings as required',
      'Fresh-water wash, prime, and apply smooth anti-fouling bottom coat',
      'Perform launch checks and harbor trial run',
    ],
    metrics: [
      { label: 'Haul-Out', value: 'Crane Lift', detail: 'Controlled sling rigging' },
      { label: 'Running Gear', value: 'Checked', detail: 'Props, shafts & struts' },
      { label: 'Hull Finish', value: 'Refreshed', detail: 'Anti-fouling & anodes' },
      { label: 'Turnaround', value: '4–7 Days', detail: 'Haul-out to relaunch' },
    ],
    specs: {
      classSociety: 'Manufacturer Standards',
      turnaroundTime: '4–7 Days',
      dockyardLocation: 'Victoria Island, Lagos',
      coatingSpecification: 'Smooth marine anti-fouling',
    },
    outcomes: [
      'Quiet, vibration-free cruising speed recovered across RPM range',
      'Fresh underwater corrosion and bio-fouling protection installed',
      'Smooth launch and owner sea-trial sign-off',
    ],
  },
];
