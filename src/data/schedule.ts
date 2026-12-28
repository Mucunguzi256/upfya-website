// The Agenda's chapter 8: the schedule of priority Bills and instruments.
// `rows` lists the register rows (chapters 1 to 7) that carry each item. Some items have none.
export interface Instrument { slug: string; tier: 1 | 2 | 3; name: string; short?: string; purpose: string; rows: string[] }
export const TIERS = {
  1: { label: 'Tier 1', heading: 'Bills the Forum will sponsor or re-table', role: 'Forum sponsors' },
  2: { label: 'Tier 2', heading: 'Bills the Forum will support if tabled', role: 'Forum supports if tabled' },
  3: { label: 'Tier 3, by motion', heading: 'Policies, treaties and instruments', role: 'Pursued by motion' },
} as const;
export const schedule: Instrument[] = [
  { slug: 'startups-bill', tier: 1, name: 'Startups Bill', rows: ['1-5-1'], purpose: 'Seed financing, simpler formalisation of youth and jua kali enterprises, a three-year tax exemption for citizen-owned startups with capital up to UGX 500 million, and graduate funding windows.' },
  { slug: 'science-and-innovation-fund-bill', tier: 1, name: 'Science and Innovation Fund Bill', rows: [], purpose: 'A dedicated fund financing young innovators and the commercialisation of science, technology and innovation products.' },
  { slug: 'local-content-bill', tier: 1, name: 'Local Content Bill', rows: [], purpose: 'Turns the promise that young people benefit from oil, gas, manufacturing and public works into enforceable procurement and skills-transfer obligations.' },
  { slug: 'alternative-dispute-resolution-law', tier: 2, name: 'Alternative dispute resolution law', rows: [], purpose: 'To ease case backlog and reduce the cost of access to justice.' },
  { slug: 'digital-rights-legislation', tier: 2, name: 'Digital rights legislation', rows: [], purpose: 'To establish the rights of users online, complementing the digital and media literacy framework against online radicalisation.' },
  { slug: 'national-health-insurance', tier: 2, name: 'National Health Insurance follow-through', rows: [], purpose: 'To complete the legislative and regulatory framework and start implementation towards at least 5% coverage by 2029/30.' },
  { slug: 'labour-externalisation-and-worker-protection', tier: 2, name: 'Labour externalisation and worker protection', rows: ['1-5-7'], purpose: 'To close the unregulated areas in labour externalisation identified since the Employment Amendment Act, and to support fair wages and secure contracts against casualisation.' },
  { slug: 'marrakesh-treaty', tier: 3, name: 'Marrakesh Treaty ratification', rows: ['1-6-2'], purpose: 'To ratify and domesticate the Treaty that eases access to published works for persons who are blind, visually impaired or otherwise print disabled, with consequential copyright amendment.' },
  { slug: 'national-creative-economy-policy', tier: 3, name: 'National Creative Economy Policy', rows: ['1-6-1'], purpose: 'To institutionalise youth participation in the creative economy as an ATMS anchor industry.' },
  { slug: 'unscr-2250-peace-and-security', tier: 3, name: 'UNSCR 2250 and the National Policy on Peace and Security', short: 'UNSCR 2250', rows: ['2-2-1'], purpose: 'To adopt the youth, peace and security agenda and expedite the national policy.' },
  { slug: 'national-policy-on-civic-engagement', tier: 3, name: 'National Policy on Civic Engagement and Participation', rows: ['2-1-3'], purpose: 'To institutionalise continuous civic education beyond electoral cycles.' },
  { slug: 'national-green-jobs-policy', tier: 3, name: 'National Green Jobs Policy and green taxonomy', rows: ['4-2-1', '4-2-2'], purpose: 'To align green jobs delivery with NDP IV and Green Growth Strategy targets and unlock climate finance for youth enterprise.' },
  { slug: 'artificial-intelligence-and-blockchain-policy', tier: 3, name: 'Artificial intelligence and blockchain policy', rows: ['5-1-4'], purpose: 'To establish a national policy framework for AI and blockchain as part of the digital transformation agenda.' },
  { slug: 'youth-budget-tagging', tier: 3, name: 'Youth Budget Tagging', rows: ['7-1-1', '7-1-2', '7-1-3'], purpose: 'To add age disaggregation to the gender and equity compliance system, and a youth field to the PRIME Registers and quarterly budget reporting.' },
  { slug: 'school-to-work-transition-framework', tier: 3, name: 'School-to-work transition and apprenticeship framework', rows: ['1-1-1'], purpose: 'To develop, with employers, training providers and Government, a costed placement and apprenticeship arrangement that addresses supervision, transport and training costs.' },
];
export const byTier = (tier: 1 | 2 | 3) => schedule.filter((s) => s.tier === tier);
