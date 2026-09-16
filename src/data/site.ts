// Central place for business facts referenced across the site.
// Edit here and every page picks it up.

export const business = {
  name: 'ArborSolutions',
  ownerName: 'Daniel Arrellanes',
  ownerTitle: 'ISA Certified Arborist, TRAQ',
  credentialId: 'ISA #WE-9985A',
  phoneDisplay: '(805) 325-5441',
  phoneHref: 'tel:+18053255441',
  smsHref: 'sms:+18053255441',
  emailHref: 'mailto:info@arborsolutions.pro',
  tagline: 'Independent tree & landscape assessments.',
  description:
    'Tree and landscape decisions are hard. ArborSolutions gives homeowners, HOAs, property managers, and real estate professionals independent, ISA-certified documentation — with no tree work to sell.',
  counties: ['Santa Barbara County', 'San Luis Obispo County'],
} as const;

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  summary: string;
  description: string;
  whoFor: string[];
  included: { title: string; detail: string }[];
  useCases: string[];
};

export const services: Service[] = [
  {
    slug: 'arborist-reports',
    name: 'Arborist Reports',
    shortName: 'Reports',
    eyebrow: 'Documentation',
    summary:
      'Independent, ISA-certified written reports that document tree health, structure, and risk — accepted by permitting agencies, HOAs, and courts.',
    description:
      'A formal arborist report puts findings in writing: species, condition, structural integrity, and management recommendations, prepared to the standard permitting agencies and legal proceedings require.',
    whoFor: ['Homeowners applying for a removal permit', 'HOAs documenting tree inventories', 'Attorneys and insurers needing defensible findings'],
    included: [
      { title: 'On-site inspection', detail: 'Visual assessment of species, health, structure, and site conditions.' },
      { title: 'Written findings', detail: 'Formal report with photographs, diagnosis, and clear recommendations.' },
      { title: 'Permit-ready documentation', detail: 'Formatted to meet county and municipal submission standards.' },
    ],
    useCases: ['Tree removal permits', 'HOA tree inventories', 'Insurance and legal documentation'],
  },
  {
    slug: 'tree-risk-assessments',
    name: 'Tree Risk Assessments',
    shortName: 'Risk Assessments',
    eyebrow: 'TRAQ-Qualified',
    summary:
      'TRAQ-qualified risk evaluations that rate likelihood of failure and consequence, so you know exactly what you’re managing and why.',
    description:
      'Using the ISA Tree Risk Assessment Qualification methodology, every tree is rated for likelihood of failure, likelihood of impact, and consequence — producing a defensible risk rating, not a guess.',
    whoFor: ['Property managers with liability exposure', 'HOAs conducting safety inspections', 'Owners after storm damage or visible defects'],
    included: [
      { title: 'TRAQ methodology', detail: 'Structured, industry-standard rating of failure likelihood and consequence.' },
      { title: 'Risk rating', detail: 'Clear low / moderate / high / extreme classification per tree.' },
      { title: 'Mitigation guidance', detail: 'Specific, prioritized recommendations — not just a flag.' },
    ],
    useCases: ['HOA health & safety inspections', 'FAIR Plan and insurance compliance', 'Post-storm liability review'],
  },
  {
    slug: 'second-opinions',
    name: 'Second Opinions & Proposal Review',
    shortName: 'Second Opinions',
    eyebrow: 'Independent Review',
    summary:
      'A contractor proposal reviewed against actual site conditions before you approve costly work — by someone with nothing to sell you.',
    description:
      'Before you sign off on a pruning or removal proposal, get an independent comparison between what was recommended and what a certified arborist actually finds on site.',
    whoFor: ['Homeowners with a contractor bid in hand', 'HOAs comparing vendor proposals', 'Real estate agents flagging pre-close concerns'],
    included: [
      { title: 'Proposal comparison', detail: 'Written recommendation checked against on-site conditions.' },
      { title: 'Unbiased findings', detail: 'No incentive to recommend more or less work than needed.' },
      { title: 'Plain-language summary', detail: 'What’s necessary, what isn’t, and why.' },
    ],
    useCases: ['Pruning or removal proposal review', 'Landscape contractor oversight', 'Pre-approval sanity check'],
  },
  {
    slug: 'pre-purchase-inspections',
    name: 'Pre-Purchase & Pre-Sale Inspections',
    shortName: 'Pre-Purchase Inspections',
    eyebrow: 'Real Estate',
    summary:
      'Tree condition documented before escrow closes, protecting buyers, sellers, and agents from undisclosed liabilities.',
    description:
      'Trees are rarely inspected in a standard home inspection. This assessment flags structural, health, and liability concerns before they become a post-close dispute.',
    whoFor: ['Buyers evaluating a property', 'Sellers disclosing tree condition', 'Real estate agents managing transaction risk'],
    included: [
      { title: 'Full-property survey', detail: 'Every significant tree evaluated for health and structural risk.' },
      { title: 'Disclosure-ready report', detail: 'Documentation suited to real estate disclosure requirements.' },
      { title: 'Fast turnaround', detail: 'Built around escrow timelines.' },
    ],
    useCases: ['Pre-listing disclosure', 'Buyer due diligence', 'Escrow-timeline documentation'],
  },
  {
    slug: 'tree-protection-plans',
    name: 'Tree Protection Plans',
    shortName: 'Protection Plans',
    eyebrow: 'New Construction',
    summary:
      'Impact assessments and protection plans for new builds, ADUs, and renovations, prepared for planning department submission.',
    description:
      'Construction near existing trees carries risk to both the trees and the project timeline. A protection plan documents root zones, protective fencing, and construction constraints before permits are pulled.',
    whoFor: ['Homeowners planning an ADU or addition', 'Contractors needing planning submittals', 'Architects coordinating site constraints'],
    included: [
      { title: 'Impact assessment', detail: 'Critical root zone mapping relative to proposed construction.' },
      { title: 'Protection specifications', detail: 'Fencing and protective measures per municipal standards.' },
      { title: 'Planning submittal package', detail: 'Documentation formatted for permit review.' },
    ],
    useCases: ['ADU and addition permits', 'New construction site plans', 'Planning department submissions'],
  },
];

export const serviceAreas = [
  'Santa Barbara', 'Montecito', 'Carpinteria', 'Goleta', 'Santa Ynez', 'Solvang',
  'Los Olivos', 'Buellton', 'Lompoc', 'Santa Maria', 'Orcutt',
  'San Luis Obispo', 'Arroyo Grande', 'Nipomo', 'Paso Robles',
];

export const process = [
  { step: '01', title: 'Call or text', detail: 'Describe the tree, the property, and what you need — a report, a second opinion, or an inspection.' },
  { step: '02', title: 'On-site visit', detail: 'A scheduled inspection at the property, in person, by an ISA Certified Arborist.' },
  { step: '03', title: 'Written findings', detail: 'A documented report or opinion delivered in writing, ready for the permit office, HOA board, or escrow file.' },
];
