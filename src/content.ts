// Single source of truth for all copy. Used verbatim by all three designs.
// No em dashes anywhere by design.

export const brand = {
  name: 'PANFIL GROWTH',
  tagline: 'Dialysis Infrastructure Planning & Cost Engineering',
  heroHeadline: 'We Speak Contractor. We Protect Capital.',
  heroSubhead:
    'Dialysis-specific infrastructure expertise combined with trade-level cost engineering. Built for scale. Priced with discipline.',
  primaryCta: 'Schedule a Build Strategy Call',
  positioning:
    "Panfil Growth serves as the owner-side advisor for dialysis organizations planning infrastructure expansion. We represent the operator's capital and ensure projects are scoped correctly, priced correctly, and repeatable across markets.",
  email: 'adam@panfilgrowth.com',
}

export const experience = {
  id: 'experience',
  eyebrow: 'Dialysis-Specific Infrastructure Experience',
  points: [
    'Oversaw operational responsibility across 200+ dialysis locations',
    'Led six states through regulatory licensing for home dialysis programs',
    'Designed and built compliant home training centers',
    'Understands what surveyors require versus what contractors overbuild',
  ],
  body:
    'Leading six states through home dialysis licensing required designing compliant training centers that passed survey, supported nurses, and functioned efficiently in real-world environments. That experience informs every scope review and infrastructure decision.',
  pullQuote: 'We understand what must be built. And what does not.',
}

export const prototype = {
  id: 'approach',
  eyebrow: 'Repeatable Design / Standardized Prototype Model',
  intro:
    'Every home dialysis training center should follow a repeatable layout model. Standardization reduces architectural redesign, limits change orders, and strengthens subcontractor pricing leverage.',
  list: [
    'Consistent plumbing zones',
    'Defined electrical capacity and panel placement',
    'Standardized millwork',
    'Repeatable workflow design',
    'Uniform finishes',
  ],
  pullQuote: 'Standardization is not aesthetic. It is financial discipline.',
  benefitIntro:
    'When plumbing zones, electrical panel placement, millwork, and workflow are consistent across markets:',
  benefits: [
    'Architectural redesign decreases',
    'Permitting becomes predictable',
    'Subcontractors bid with greater confidence',
    'Change orders decline',
  ],
  closer: 'Repeatable design drives cost control.',
}

export const costEngineering = {
  id: 'cost-engineering',
  eyebrow: 'Cost Engineering',
  heading: 'Most Organizations Review Bids. We Deconstruct Them.',
  body:
    'Plumbing and electrical trades drive cost variability in dialysis construction. Most teams accept bids at face value. We break them down.',
  body2:
    'Healthcare projects often trigger defensive pricing. The moment a project is labeled dialysis or medical, contractors assume regulatory complexity and unknown scope risk. Pricing rises accordingly. We remove that uncertainty by translating dialysis requirements into trade language before bids are submitted.',
  partner:
    'Our construction partner brings 35 years of commercial construction experience and conducts detailed trade takeoffs before bids are finalized.',
  includesIntro: 'This includes:',
  includes: [
    'Breaking scope down by construction phase',
    'Estimating realistic crew size and duration',
    'Calculating labor hours',
    'Reviewing linear footage of pipe and conduit',
    'Evaluating material quantities',
  ],
  proof: {
    bidValue: '$30,000',
    scopeValue: '$15,000',
    text:
      'When a plumbing bid comes in at $30,000 and our scope analysis indicates it should be closer to $15,000, we have the data to support that position.',
  },
  grounded:
    'When trades know their scope will be evaluated at the labor-hour and material level, pricing becomes grounded in production reality.',
  pullQuote: 'We do not negotiate emotionally. We negotiate from scope logic.',
}

export const psychology = {
  id: 'psychology',
  eyebrow: 'Contractor Psychology',
  heading: 'We Speak Contractor',
  body:
    'Healthcare projects often trigger defensive pricing. Contractors see dialysis and assume unknown regulatory risk. We remove uncertainty:',
  list: [
    'Clarifying dialysis requirements up front',
    'Standardizing layouts',
    'Reducing change-order risk',
    'Translating clinical needs into trade language',
  ],
  closer: 'Contractors price differently when the owner understands production math.',
}

export const marketEntry = {
  id: 'market-entry',
  eyebrow: 'Market Entry',
  heading: 'Structured Contractor Sourcing. Experienced Vetting.',
  body:
    'When entering new markets, we use data-driven sourcing tools to identify qualified commercial trades. These candidates are filtered through structured screening criteria before being personally vetted by an experienced construction leader.',
  list: [
    'Rapidly identify qualified subcontractors',
    'Avoid inexperienced bidders',
    'Shortlist serious trades',
    'Maintain pricing discipline',
  ],
  closer: 'Speed from structured sourcing. Discipline from experience.',
}

export const adaptiveReuse = {
  id: 'adaptive-reuse',
  eyebrow: 'Adaptive Reuse',
  heading: 'Retail & Office Conversions',
  body:
    'Home dialysis training centers do not require hospital-grade construction. They require intelligent adaptation of commercial real estate. These facilities can be adapted to standard commercial environments without overbuilding.',
  cards: [
    {
      title: '20 × 60 Retail Strip',
      text: 'Standard retail bays converted to compliant training layouts',
    },
    {
      title: 'Adjacent Retail Suites',
      text: 'Combined into 2,400 sq ft dialysis training facilities',
    },
    {
      title: 'Underutilized Office Space',
      text: 'Repurposed commercial environments without hospital-grade overbuilding',
    },
  ],
}

export const scale = {
  id: 'deployment',
  eyebrow: 'Scale',
  heading: 'Built for Repeat Deployment',
  body:
    'The objective is not a single successful build. It is a repeatable model that can be deployed consistently across markets. Through prototype standardization, trade-level cost analysis, and disciplined contractor selection, organizations gain:',
  list: [
    'Predictable capital ranges',
    'Consistent design',
    'Reduced redesign across markets',
    'Stronger vendor relationships over time',
  ],
  closer: 'Expansion becomes structured rather than reactive.',
}

export const contact = {
  id: 'contact',
  eyebrow: 'Contact',
  heading: 'Schedule a Call',
  body: "Before approving another construction contract, let's evaluate the scope together.",
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true, placeholder: '' },
    { name: 'email', label: 'Email', type: 'email', required: true, placeholder: '' },
    { name: 'phone', label: 'Phone', type: 'tel', required: false, placeholder: '' },
    { name: 'company', label: 'Company', type: 'text', required: false, placeholder: '' },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
      placeholder: 'Tell us about your project scope, timeline, or questions',
    },
  ] as const,
  button: 'Send Message',
}

export const footer = {
  name: 'PANFIL GROWTH',
  line: 'Dialysis Infrastructure Planning and Cost Engineering. National Reach.',
  navigate: {
    heading: 'Navigate',
    items: [
      { label: 'Experience', href: '#experience' },
      { label: 'Approach', href: '#approach' },
      { label: 'Cost Engineering', href: '#cost-engineering' },
      { label: 'Deployment', href: '#deployment' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  services: {
    heading: 'Services',
    items: [
      'Prototype Development',
      'Trade Takeoffs',
      'Bid Evaluation',
      'Multi-State Rollout',
    ],
  },
  copyright: '© 2026 Panfil Growth. All rights reserved.',
}

export const stats = [
  { value: '200+', label: 'Dialysis locations overseen' },
  { value: 'Six', label: 'States licensed for home dialysis' },
  { value: '35', label: 'Years of commercial construction' },
  { value: '$30k→$15k', label: 'Scope-driven bid correction' },
]
