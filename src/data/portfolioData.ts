export type ProjectCategory = 'All' | 'Web Apps' | 'Design Systems' | 'Editorial';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  imageUrl?: string;
  imageAlt: string;
  featured?: boolean;
  liveUrl: string;
}

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_studio_portrait_1796628423355.jpg',
  alt: 'Abishek S working on an architectural interface grid at a sunlit birch studio desk',
};

export const PORTFOLIO_METRICS: MetricItem[] = [
  {
    value: '07 yrs',
    label: 'Product & Frontend',
    context: 'Shipping production web software since 2019',
  },
  {
    value: '34',
    label: 'Shipped Releases',
    context: 'Across fintech, publishing, and audio tooling',
  },
  {
    value: '14',
    label: 'Design Systems',
    context: 'Tokenized component libraries for multi-team orgs',
  },
  {
    value: '99.8%',
    label: 'Lighthouse Score',
    context: 'Median performance & accessibility audit score',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-treasury',
    title: 'Meridian Treasury Ledger',
    client: 'Meridian Capital',
    category: 'Web Apps',
    year: '2026',
    role: 'Lead Frontend Engineer & UI Designer',
    summary:
      'Real-time cash-flow forecasting and multi-currency portfolio workspace built for institutional finance teams.',
    challenge:
      'Treasury analysts spent hours reconciling fragmented CSV exports across six regional banking portals with sluggish legacy tables.',
    solution:
      'Engineered a keyboard-first financial grid with virtualized rows, deterministic chart tooltips, and zero-layout-shift responsive breakpoints.',
    outcome: '42% faster daily reconciliation across 180 enterprise desks within 90 days of launch.',
    deliverables: ['Interface Architecture', 'Virtualized Data Grid', 'Charting Engine'],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Canvas Charts'],
    imageUrl: '/src/assets/images/project_fintech_ledger_1796628424883.jpg',
    imageAlt: 'Silver laptop on travertine stone displaying Meridian Treasury Ledger financial analytics',
    featured: true,
    liveUrl: '#contact',
  },
  {
    id: 'basel-monographs',
    title: 'Basel Architectural Monographs',
    client: 'Kunsthalle Press',
    category: 'Editorial',
    year: '2025',
    role: 'Art Direction & Web Development',
    summary:
      'Digital archive and reading room cataloguing 400+ modernist Swiss concrete structures and archival blueprints.',
    challenge:
      'High-resolution archival plates caused severe mobile bandwidth bottlenecks and inconsistent grid alignment across tablet viewports.',
    solution:
      'Designed an asymmetric 12-column Swiss typographic layout paired with progressive image decoding and instant keyboard-navigable plate indexing.',
    outcome: '3.1x average session duration and 99/100 mobile performance on archival plate pages.',
    deliverables: ['Editorial Grid System', 'Lightbox Plate Viewer', 'Responsive Typography'],
    stack: ['HTML5', 'CSS Grid', 'JavaScript', 'Progressive Media'],
    imageUrl: '/src/assets/images/project_architecture_archive_1796628423877.jpg',
    imageAlt: 'Tablet on concrete displaying Swiss architectural monograph website with monochrome building photos',
    liveUrl: '#contact',
  },
  {
    id: 'kobalt-web-synth',
    title: 'Kobalt Polyphonic Web Synth',
    client: 'Kobalt Instruments',
    category: 'Web Apps',
    year: '2025',
    role: 'Interactive Engineer',
    summary:
      'Low-latency browser synthesizer and oscilloscope studio powered by Web Audio API worklets and precision rotary controls.',
    challenge:
      'Touch-friendly rotary dials and real-time FFT spectrum rendering frequently dropped frames on mid-range laptops.',
    solution:
      'Decoupled audio DSP threads from the 60fps canvas renderer and implemented pointer-capture drag math for hardware-accurate knob feel.',
    outcome: 'Adopted by 28,000+ sound designers in its first quarter with sub-12ms audio latency.',
    deliverables: ['Web Audio Engine', 'Canvas Oscilloscope', 'Tactile Control Kit'],
    stack: ['Web Audio API', 'Canvas 2D', 'TypeScript', 'Pointer Events'],
    imageUrl: '/src/assets/images/project_audio_synth_1796628423343.jpg',
    imageAlt: 'Studio monitor displaying Kobalt Synth interface with cobalt dials and live waveform oscilloscope',
    liveUrl: '#contact',
  },
  {
    id: 'botanica-observed',
    title: 'Botanica Observed Journal',
    client: 'Pacific Herbarium',
    category: 'Editorial',
    year: '2024',
    role: 'Product Designer & Frontend Developer',
    summary:
      'Field-ready botanical taxonomy publication crafted for researchers across desktop workstations, tablets, and field phones.',
    challenge:
      'Field botanists needed reliable offline reading, crisp taxonomic tables, and legible typography in bright outdoor sunlight.',
    solution:
      'Built a high-contrast warm-paper reading system with fluid clamp() type scales and accessible specimen comparison views.',
    outcome: '+64% mobile readership growth across 14 university herbarium partners in 6 months.',
    deliverables: ['Responsive Reading System', 'Specimen Catalog', 'Accessibility Audit'],
    stack: ['Semantic HTML', 'Modern CSS', 'JavaScript', 'WCAG AA'],
    imageUrl: '/src/assets/images/project_botanical_journal_1796628425078.jpg',
    imageAlt: 'Tablet and smartphone on woven linen displaying Botanica Observed botanical research journal',
    liveUrl: '#contact',
  },
  {
    id: 'forma-token-system',
    title: 'Forma UI Token & Grid System',
    client: 'Forma Health',
    category: 'Design Systems',
    year: '2025',
    role: 'Design Systems Architect',
    summary:
      'Multi-brand design token architecture, accessible form primitives, and automated contrast verification across 42 UI components.',
    challenge:
      'Three product squads maintained divergent CSS stylesheets, resulting in inconsistent form validation and duplicated accessibility bugs.',
    solution:
      'Consolidated spacing, color contrast pairs, and focus-ring rules into a single CSS custom property pipeline with living component documentation.',
    outcome: 'Cut new feature UI assembly time by 55% and eliminated WCAG contrast regressions.',
    deliverables: ['Token Pipeline', 'Form & Modal Primitives', 'Documentation Portal'],
    stack: ['CSS Variables', 'TypeScript', 'ARIA Patterns', 'Design Tokens'],
    imageAlt: 'Forma UI Token and Grid System architectural specimen diagram',
    liveUrl: '#contact',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Frontend Architecture & JavaScript Engineering',
    description:
      'Clean, maintainable TypeScript, React, and vanilla JavaScript applications engineered for sub-second initial paint and predictable state.',
    tools: 'HTML5 · CSS3 · JavaScript · TypeScript · React',
  },
  {
    index: '02.',
    title: 'Responsive Interface & Editorial Design',
    description:
      'Fluid layouts that scale seamlessly from 360px mobile viewports to 1440px studio displays with deliberate typographic hierarchy.',
    tools: 'CSS Grid · Flexbox · Fluid Type · Art Direction',
  },
  {
    index: '03.',
    title: 'Design Systems & Accessible Primitives',
    description:
      'Reusable component libraries, keyboard-navigable modals, and semantic forms verified against WCAG 2.1 AA contrast and focus standards.',
    tools: 'Design Tokens · ARIA · Keyboard Navigation',
  },
  {
    index: '04.',
    title: 'Performance & Interactive Prototyping',
    description:
      'Compositor-first micro-interactions, progressive asset loading, and rapid browser prototypes that turn complex flows into tactile experiences.',
    tools: 'Core Web Vitals · Motion · Canvas & SVG',
  },
];

export const TESTIMONIAL = {
  quote:
    'Abishek redesigned our entire treasury workspace from the ground up. Before our engagement, analysts waited six seconds per ledger filter and avoided mobile completely; after shipping the new architecture, reconciliation times dropped by 42% and every workflow feels effortless.',
  author: 'Henrik Lindholm',
  role: 'VP of Product',
  organization: 'Meridian Capital',
};
