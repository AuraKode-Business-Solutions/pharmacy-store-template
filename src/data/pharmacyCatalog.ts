export type ProductCategory =
  | 'Rx Prescription'
  | 'OTC Essentials'
  | 'Supplements'
  | 'Derma Care';

export type VesselStyle =
  | 'amber-jar'
  | 'amber-dropper'
  | 'frosted-vial'
  | 'clinical-tube'
  | 'blister-pack';

export interface GenericAlternative {
  name: string;
  manufacturer: string;
  salt: string;
  dosage: string;
  price: number;
  savingsPct: number;
  certification: string;
}

export interface PharmacyProduct {
  id: string;
  slug: string;
  name: string;
  brandLine: string;
  genericSalt: string;
  category: ProductCategory;
  isRx: boolean;
  isChronicCare?: boolean;
  isDiagnostic?: boolean;
  inStock: boolean;
  price: number;
  compareAtPrice?: number;
  dosages: string[];
  defaultDosage: string;
  packSizes: { label: string; count: number; multiplier: number }[];
  defaultPackIndex: number;
  vesselStyle: VesselStyle;
  accentTone: string;
  batchId: string;
  expiryDate: string;
  labPurity: string;
  purityNumeric: number;
  uspGrade: string;
  coldChainRequired: boolean;
  storageTemp: string;
  deliveryEta: string;
  symptoms: string[];
  shortSummary: string;
  clinicalDescription: string;
  dosageGuidelines: string;
  compositionDetails: string;
  sideEffects: {
    common: string[];
    precautions: string[];
  };
  safetyInteractions: string[];
  genericAlternatives: GenericAlternative[];
  storageVerification: string;
}

export const PHARMACY_CATALOG: PharmacyProduct[] = [
  {
    id: 'med-01',
    slug: 'helios-d3-k2-liposomal',
    name: 'Helios D3 + K2 Complex',
    brandLine: 'HELVETIA FORMULARY',
    genericSalt: 'CHOLECALCIFEROL • MK-7',
    category: 'Supplements',
    isRx: false,
    inStock: true,
    price: 38.0,
    compareAtPrice: 46.0,
    dosages: ['1000 IU', '2000 IU', '5000 IU'],
    defaultDosage: '2000 IU',
    packSizes: [
      { label: '30 Caps', count: 30, multiplier: 1 },
      { label: '60 Caps', count: 60, multiplier: 1.85 },
      { label: '90 Caps', count: 90, multiplier: 2.6 },
    ],
    defaultPackIndex: 1,
    vesselStyle: 'amber-jar',
    accentTone: '#92400E',
    batchId: 'BCH-26-D3K2-884',
    expiryDate: 'NOV 2028',
    labPurity: '99.8%',
    purityNumeric: 99.8,
    uspGrade: 'USP-NF Verified',
    coldChainRequired: false,
    storageTemp: '15°C – 25°C UV-Shielded',
    deliveryEta: 'Today, 6:00 PM – 8:00 PM',
    symptoms: ['Vitamin D3', 'Immunity', 'Bone Density', 'Fatigue'],
    shortSummary:
      'Cold-pressed lipid-suspended Cholecalciferol paired with trans-MK-7 for optimal calcium transport.',
    clinicalDescription:
      'Formulated in amber UV-filtering apothecary glass using pharmaceutical-grade MenaQ7® MK-7 and lichen-derived Vitamin D3 suspended in organic olive MCTs for consistent serum 25(OH)D absorption.',
    dosageGuidelines:
      'Take 1 capsule daily with a fat-containing meal. For 5000 IU protocols, confirm baseline serum 25(OH)D levels with your clinician every 90 days.',
    compositionDetails:
      'Cholecalciferol (Vitamin D3) 50 mcg (2000 IU), Menaquinone-7 (trans-MK-7) 100 mcg, Cold-Pressed Olive Lipid Matrix 310 mg. Free from titanium dioxide, gluten, and synthetic colorants.',
    sideEffects: {
      common: [
        'Well tolerated at physiological doses; mild GI fullness if taken fasting.',
      ],
      precautions: [
        'Avoid exceeding 4,000 IU daily long-term without medical monitoring.',
      ],
    },
    safetyInteractions: [
      'Consult your physician before combining with warfarin or coumarin anticoagulants (Vitamin K2 modulation).',
      'Separate administration by 2 hours from bile acid sequestrants (cholestyramine) or orlistat.',
    ],
    genericAlternatives: [
      {
        name: 'VitD3-K2 Clinical Standard',
        manufacturer: 'Basel Generic Labs',
        salt: 'Cholecalciferol + Menaquinone-7',
        dosage: '2000 IU',
        price: 24.5,
        savingsPct: 35,
        certification: 'WHO-GMP • Bio-Equivalent',
      },
      {
        name: 'Cholecalciferol Softgels USP',
        manufacturer: 'Nordic Pharma',
        salt: 'Cholecalciferol USP (D3 Only)',
        dosage: '2000 IU',
        price: 16.0,
        savingsPct: 58,
        certification: 'USP Monograph Verified',
      },
    ],
    storageVerification:
      'Nitrogen-flushed UV-400 amber vessel. Scan QR collar to view certificate of analysis.',
  },
  {
    id: 'med-02',
    slug: 'neurocalm-mag-threonate',
    name: 'NeuroCalm Mag-L-Threonate',
    brandLine: 'AETHER NEURO',
    genericSalt: 'MAGNESIUM L-THREONATE • L-THEANINE',
    category: 'Supplements',
    isRx: false,
    inStock: true,
    price: 54.0,
    dosages: ['250mg', '500mg', '1000mg'],
    defaultDosage: '500mg',
    packSizes: [
      { label: '30 Caps', count: 30, multiplier: 1 },
      { label: '60 Caps', count: 60, multiplier: 1.85 },
      { label: '90 Caps', count: 90, multiplier: 2.65 },
    ],
    defaultPackIndex: 1,
    vesselStyle: 'frosted-vial',
    accentTone: '#0B6E63',
    batchId: 'BCH-26-MGLT-412',
    expiryDate: 'JAN 2029',
    labPurity: '99.9%',
    purityNumeric: 99.9,
    uspGrade: 'cGMP Certified',
    coldChainRequired: false,
    storageTemp: '15°C – 22°C Moisture-Lock',
    deliveryEta: 'Today, 6:00 PM – 8:00 PM',
    symptoms: ['Sleep', 'Stress', 'Cognitive Focus', 'Restlessness'],
    shortSummary:
      'Blood-brain barrier bioavailable magnesium chelate buffered with pure L-Theanine for restorative sleep.',
    clinicalDescription:
      'Dual-phase delayed-release formulation combining Magtein® Magnesium L-Threonate with Suntheanine® to calm nocturnal hyperarousal and support deep slow-wave sleep architecture without morning sedation.',
    dosageGuidelines:
      'Take 2 capsules 45–60 minutes prior to sleep with water. May be split into morning/evening dosing for daytime calm.',
    compositionDetails:
      'Magnesium L-Threonate 500 mg (yielding 36 mg elemental Mg per cap), L-Theanine 100 mg, Hypromellose plant capsule.',
    sideEffects: {
      common: [
        'Mild relaxation or drowsiness within 45 minutes of ingestion.',
        'Rare mild loose stools at 1000mg+ dosages.',
      ],
      precautions: [
        'Do not operate heavy machinery after evening dose if sensitive to L-Theanine.',
      ],
    },
    safetyInteractions: [
      'Separate dosing by at least 2 hours from tetracycline or fluoroquinolone antibiotics.',
      'Use with caution in moderate-to-severe renal insufficiency (eGFR < 30 mL/min).',
    ],
    genericAlternatives: [
      {
        name: 'Magnesium Glycinate Buffered USP',
        manufacturer: 'Alpine Therapeutics',
        salt: 'Magnesium Bisglycinate Chelate',
        dosage: '500mg',
        price: 29.0,
        savingsPct: 46,
        certification: 'WHO-GMP Certified',
      },
    ],
    storageVerification:
      'Desiccant-sealed frosted apothecary bottle stored in climate-controlled dispensary vaults.',
  },
  {
    id: 'med-03',
    slug: 'metformin-xr-precision',
    name: 'GlucoStabilize XR',
    brandLine: 'GENEVA ENDOCRINE',
    genericSalt: 'METFORMIN HYDROCHLORIDE XR',
    category: 'Rx Prescription',
    isRx: true,
    isChronicCare: true,
    inStock: true,
    price: 32.0,
    dosages: ['500mg', '750mg', '1000mg'],
    defaultDosage: '500mg',
    packSizes: [
      { label: '30 Tabs', count: 30, multiplier: 1 },
      { label: '60 Tabs', count: 60, multiplier: 1.8 },
      { label: '90 Tabs', count: 90, multiplier: 2.5 },
    ],
    defaultPackIndex: 2,
    vesselStyle: 'blister-pack',
    accentTone: '#0E171A',
    batchId: 'BCH-26-METX-901',
    expiryDate: 'AUG 2028',
    labPurity: '99.94%',
    purityNumeric: 99.94,
    uspGrade: 'FDA / EMA Monograph',
    coldChainRequired: true,
    storageTemp: '15°C – 20°C Climate Controlled',
    deliveryEta: '2-Hour Cold-Chain Dispatch',
    symptoms: ['Glycemic Control', 'Insulin Sensitivity', 'PCOS', 'Chronic Care'],
    shortSummary:
      'Osmotic extended-release glycemic therapy screened for zero NDMA nitrosamine impurities.',
    clinicalDescription:
      'Hydrophilic polymer matrix delivers uniform 24-hour plasma release, substantially reducing gastrointestinal irritation compared to immediate-release metformin tablets.',
    dosageGuidelines:
      'Swallow whole with evening meal; never crush or chew extended-release matrix tablets. Titrate only per prescribing physician schedule.',
    compositionDetails:
      'Metformin Hydrochloride USP 500 mg / 750 mg / 1000 mg. Inactive: Hypromellose 2208, colloidal silicon dioxide, magnesium stearate.',
    sideEffects: {
      common: [
        'Transient mild nausea or metallic taste during first 7 days of therapy.',
      ],
      precautions: [
        'Seek immediate care for unusual muscle pain, severe fatigue, or rapid breathing (rare lactic acidosis risk).',
      ],
    },
    safetyInteractions: [
      'Rx Required: Licensed physician prescription verified prior to dispatch.',
      'Hold 48 hours prior to iodinated IV contrast imaging studies and verify renal function before restarting.',
      'Monitor serum Vitamin B12 annually; avoid excessive alcohol consumption.',
    ],
    genericAlternatives: [
      {
        name: 'Metformin HCl ER Generic USP',
        manufacturer: 'Teva / Sandoz Formulary',
        salt: 'Metformin Hydrochloride ER',
        dosage: '500mg',
        price: 14.0,
        savingsPct: 56,
        certification: 'FDA AB-Rated Bio-Equivalent',
      },
    ],
    storageVerification:
      'Serialized DSCSA track-and-trace blister foil. Dispatched in insulated thermal courier pouch.',
  },
  {
    id: 'med-04',
    slug: 'acetaminophen-rapid-usp',
    name: 'Analgesic Ultra-Pure',
    brandLine: 'AETHER ESSENTIALS',
    genericSalt: 'PARACETAMOL • ACETAMINOPHEN USP',
    category: 'OTC Essentials',
    isRx: false,
    inStock: true,
    price: 16.0,
    dosages: ['325mg', '500mg', '650mg'],
    defaultDosage: '500mg',
    packSizes: [
      { label: '24 Tabs', count: 24, multiplier: 1 },
      { label: '50 Tabs', count: 50, multiplier: 1.75 },
      { label: '100 Tabs', count: 100, multiplier: 3.0 },
    ],
    defaultPackIndex: 0,
    vesselStyle: 'blister-pack',
    accentTone: '#0B6E63',
    batchId: 'BCH-26-PARA-118',
    expiryDate: 'DEC 2028',
    labPurity: '99.97%',
    purityNumeric: 99.97,
    uspGrade: 'USP-NF Verified',
    coldChainRequired: false,
    storageTemp: '15°C – 25°C Dry',
    deliveryEta: '2-Hour Express Dispatch',
    symptoms: ['Migraine', 'Fever', 'Headache', 'Pain Relief', 'Paracetamol'],
    shortSummary:
      'Rapid-disintegration analgesic caplets free of artificial dyes, titanium dioxide, and SLS.',
    clinicalDescription:
      'Micronized Paracetamol USP crystals engineered for gastric dispersion under 4 minutes, providing predictable antipyretic and analgesic onset without gastric mucosal irritation.',
    dosageGuidelines:
      'Adults: 1–2 tablets every 6 hours as needed. Do not exceed 3,000 mg (6 × 500mg tablets) in any 24-hour window.',
    compositionDetails:
      'Acetaminophen (Paracetamol) USP 500 mg. Inactive: Pregelatinized maize starch, povidone K30, vegetable stearic acid.',
    sideEffects: {
      common: ['Gentle on gastric mucosa when taken at recommended doses.'],
      precautions: [
        'Check all cold/flu combinations to prevent inadvertent cumulative acetaminophen overdose.',
      ],
    },
    safetyInteractions: [
      'Avoid concurrent heavy alcohol intake (increased hepatic metabolism load).',
      'Consult clinician if taking chronic warfarin therapy (> 2,000 mg/day may elevate INR).',
    ],
    genericAlternatives: [
      {
        name: 'Paracetamol BP 500mg Dispensary Pack',
        manufacturer: 'Helvetia Generics',
        salt: 'Paracetamol USP/BP',
        dosage: '500mg',
        price: 9.5,
        savingsPct: 41,
        certification: 'WHO-GMP Certified',
      },
    ],
    storageVerification:
      'Child-resistant clinical blister pack with individual batch QR verification.',
  },
  {
    id: 'med-05',
    slug: 'tretinoin-microsphere-gel',
    name: 'DermaRetin Micro-Gel',
    brandLine: 'ZURICH DERMATOLOGY',
    genericSalt: 'TRETINOIN • CERAMIDE NP',
    category: 'Derma Care',
    isRx: true,
    inStock: true,
    price: 62.0,
    dosages: ['0.025%', '0.05%', '0.1%'],
    defaultDosage: '0.05%',
    packSizes: [
      { label: '30g Pump', count: 1, multiplier: 1 },
      { label: '50g Pump', count: 1, multiplier: 1.5 },
    ],
    defaultPackIndex: 0,
    vesselStyle: 'clinical-tube',
    accentTone: '#92400E',
    batchId: 'BCH-26-TRET-307',
    expiryDate: 'OCT 2027',
    labPurity: '99.7%',
    purityNumeric: 99.7,
    uspGrade: 'USP Dermatological',
    coldChainRequired: true,
    storageTemp: '8°C – 15°C Light-Protected',
    deliveryEta: 'Tomorrow by 10:30 AM (Cold-Chain)',
    symptoms: ['Acne', 'Photoaging', 'Cellular Turnover', 'Texture'],
    shortSummary:
      'Porous micro-sponge encapsulated retinoid suspended in a ceramide-rich clinical emulsion.',
    clinicalDescription:
      'Gradual overnight release of all-trans retinoic acid into the stratum corneum minimizes barrier disruption and peeling compared to conventional tretinoin creams.',
    dosageGuidelines:
      'Apply one pea-sized amount to completely dry skin nightly, 20 minutes after cleansing. Follow with broad-spectrum SPF 50+ each morning.',
    compositionDetails:
      'Tretinoin USP 0.05% w/w in Squalane, Ceramide NP, Niacinamide 2% buffered vehicle.',
    sideEffects: {
      common: [
        'Mild transient flaking or warmth during weeks 1–3 of retinization.',
      ],
      precautions: [
        'Strict contraindication during pregnancy or planned conception.',
      ],
    },
    safetyInteractions: [
      'Rx Required: Valid dermatology or primary care prescription needed.',
      'Do not layer simultaneously with benzoyl peroxide or high-strength AHAs/BHAs.',
    ],
    genericAlternatives: [
      {
        name: 'Tretinoin Cream USP 0.05%',
        manufacturer: 'Bausch / Perrigo Rx',
        salt: 'Tretinoin USP',
        dosage: '0.05%',
        price: 38.0,
        savingsPct: 39,
        certification: 'FDA AB-Rated Bio-Equivalent',
      },
    ],
    storageVerification:
      'Nitrogen-purged UV-opaque airless pump prevents oxidative retinoid degradation.',
  },
  {
    id: 'med-06',
    slug: 'rosuvastatin-cardio-pure',
    name: 'CardioPure Rosuvastatin',
    brandLine: 'BASEL VASCULAR',
    genericSalt: 'ROSUVASTATIN CALCIUM USP',
    category: 'Rx Prescription',
    isRx: true,
    isChronicCare: true,
    inStock: true,
    price: 28.0,
    dosages: ['5mg', '10mg', '20mg'],
    defaultDosage: '10mg',
    packSizes: [
      { label: '30 Tabs', count: 30, multiplier: 1 },
      { label: '60 Tabs', count: 60, multiplier: 1.8 },
      { label: '90 Tabs', count: 90, multiplier: 2.4 },
    ],
    defaultPackIndex: 2,
    vesselStyle: 'frosted-vial',
    accentTone: '#0B6E63',
    batchId: 'BCH-26-ROSU-719',
    expiryDate: 'MAR 2029',
    labPurity: '99.95%',
    purityNumeric: 99.95,
    uspGrade: 'WHO-GMP & FDA',
    coldChainRequired: false,
    storageTemp: '15°C – 25°C Moisture-Lock',
    deliveryEta: '2-Hour Express Dispatch',
    symptoms: ['Cholesterol', 'ApoB', 'Cardiovascular', 'Chronic Care'],
    shortSummary:
      'Selective hydrophilic HMG-CoA reductase inhibitor with minimal CYP3A4 interaction burden.',
    clinicalDescription:
      'Film-coated clinical tablets formulated for predictable hepatic uptake and consistent LDL-C and ApoB reduction across 24-hour dosing cycles.',
    dosageGuidelines:
      'Take 1 tablet once daily at any time of day, with or without food. Maintain consistent daily timing.',
    compositionDetails:
      'Rosuvastatin Calcium USP equivalent to 10 mg rosuvastatin. Inactive: Microcrystalline cellulose, dibasic calcium phosphate.',
    sideEffects: {
      common: ['Mild transient headache or subtle GI upset in < 3% of patients.'],
      precautions: [
        'Report unexplained persistent muscle soreness, tenderness, or dark urine promptly.',
      ],
    },
    safetyInteractions: [
      'Rx Required: Baseline lipid panel and hepatic enzyme review recommended.',
      'Avoid co-administration with cyclosporine or gemfibrozil.',
    ],
    genericAlternatives: [
      {
        name: 'Rosuvastatin Calcium Generic',
        manufacturer: 'Accord Healthcare',
        salt: 'Rosuvastatin Calcium USP',
        dosage: '10mg',
        price: 12.5,
        savingsPct: 55,
        certification: 'FDA AB-Rated Bio-Equivalent',
      },
    ],
    storageVerification:
      'Laser-etched tamper collar with DSCSA serialization.',
  },
  {
    id: 'med-07',
    slug: 'azelaic-ectoin-barrier-serum',
    name: 'Barrier-Calm Azelaic 15%',
    brandLine: 'ZURICH DERMATOLOGY',
    genericSalt: 'MICRONIZED AZELAIC ACID • ECTOIN',
    category: 'Derma Care',
    isRx: false,
    inStock: true,
    price: 46.0,
    dosages: ['10%', '15%'],
    defaultDosage: '15%',
    packSizes: [
      { label: '30mL Bottle', count: 1, multiplier: 1 },
      { label: '50mL Clinical', count: 1, multiplier: 1.55 },
    ],
    defaultPackIndex: 0,
    vesselStyle: 'amber-dropper',
    accentTone: '#0B6E63',
    batchId: 'BCH-26-AZEL-552',
    expiryDate: 'SEP 2028',
    labPurity: '99.6%',
    purityNumeric: 99.6,
    uspGrade: 'Dermatologist Tested',
    coldChainRequired: false,
    storageTemp: '15°C – 25°C',
    deliveryEta: 'Today, 6:00 PM – 8:00 PM',
    symptoms: ['Redness', 'Rosacea', 'Blemishes', 'Skin Barrier'],
    shortSummary:
      '4-micron azelaic suspension buffered with 2% Ectoin and Madecassoside to calm visible redness.',
    clinicalDescription:
      'Ultra-fine micronization eliminates gritty crystallization while calming pro-inflammatory cytokines and reinforcing stratum corneum lipid cohesion.',
    dosageGuidelines:
      'Apply 3–4 drops morning and evening after gentle cleansing. Suitable for sensitive and pregnancy-safe routines.',
    compositionDetails:
      'Azelaic Acid 15%, Ectoin 2%, Niacinamide 4%, Madecassoside 0.5%, pH 4.9.',
    sideEffects: {
      common: ['Mild transient warmth during the first 3–5 applications.'],
      precautions: ['Avoid direct contact with eyelids or mucous membranes.'],
    },
    safetyInteractions: [
      'Compatible with niacinamide, hyaluronic acid, and daily mineral sunscreens.',
    ],
    genericAlternatives: [
      {
        name: 'Azelaic Acid Suspension 10%',
        manufacturer: 'Clinical Formulations',
        salt: 'Azelaic Acid USP',
        dosage: '10%',
        price: 22.0,
        savingsPct: 52,
        certification: 'cGMP Certified',
      },
    ],
    storageVerification:
      'Amber UV-blocking glass dropper preserves peptide and ectoin potency.',
  },
  {
    id: 'med-08',
    slug: 'pulsecore-biosensor-cgm',
    name: 'PulseCore Biosensor Kit',
    brandLine: 'HELVETIA DIAGNOSTICS',
    genericSalt: 'INTERSTITIAL GLUCOSE TELEMETRY',
    category: 'OTC Essentials',
    isRx: false,
    isDiagnostic: true,
    inStock: true,
    price: 118.0,
    dosages: ['14-Day Kit', '28-Day Kit'],
    defaultDosage: '14-Day Kit',
    packSizes: [
      { label: '1 Sensor', count: 1, multiplier: 1 },
      { label: '2 Sensors', count: 2, multiplier: 1.85 },
    ],
    defaultPackIndex: 0,
    vesselStyle: 'frosted-vial',
    accentTone: '#0E171A',
    batchId: 'BCH-26-DIAG-044',
    expiryDate: 'MAY 2028',
    labPurity: 'ISO 13485',
    purityNumeric: 99.9,
    uspGrade: 'CE / FDA Class II',
    coldChainRequired: true,
    storageTemp: '4°C – 25°C Sterile',
    deliveryEta: '2-Hour Cold-Chain Dispatch',
    symptoms: ['Glucose', 'Metabolic Tracking', 'Diagnostics', 'Devices'],
    shortSummary:
      'Waterproof wearable metabolic biosensor streaming continuous 60-second interstitial telemetry.',
    clinicalDescription:
      'Factory-calibrated micro-filament applicator requires zero fingerstick calibration and syncs encrypted glucose variability metrics over BLE 5.3.',
    dosageGuidelines:
      'Apply to clean upper posterior arm using the sterile single-click applicator. Replace every 14 days.',
    compositionDetails:
      'Biocompatible hydrocolloid patch, sterile enzyme micro-filament, NFC/BLE 5.3 telemetry module.',
    sideEffects: {
      common: ['Minimal local skin impression upon sensor removal after 14 days.'],
      precautions: ['Remove sensor prior to MRI, CT scan, or diathermy.'],
    },
    safetyInteractions: [
      'High-dose ascorbic acid (> 1000 mg/day) may produce slight positive bias in sensor readings.',
    ],
    genericAlternatives: [],
    storageVerification:
      'Gamma-sterilized sterile chamber with thermal excursion indicator seal.',
  },
];

export const TRUST_PILLARS = [
  {
    code: 'WHO-GMP',
    title: 'WHO-GMP Certified Supply',
    detail: 'Direct procurement from audited Swiss, European, and FDA-registered facilities.',
  },
  {
    code: 'DSCSA-26',
    title: '100% Authentic Batch-Tracked',
    detail: 'Every bottle carries serialized lot verification, potency assay, and expiry logs.',
  },
  {
    code: 'HIPAA / GDPR',
    title: 'HIPAA-Encrypted Rx Vault',
    detail: 'Zero-knowledge AES-256 prescription handling with automatic post-review purge.',
  },
  {
    code: '24/7 RPh',
    title: '24/7 Licensed Pharmacists',
    detail: 'Clinical drug-interaction screening and private pharmacist consults on demand.',
  },
];
