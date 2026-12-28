// The Forum's organs, offices and departments, from the Memorandum and Articles of Association
// and the draft Five-Year Blueprint. Names stay as placeholders until supplied and approved.
export const organs: [string, string][] = [
  ['General Meeting', 'The supreme governing body. It considers reports, budgets and constitutional amendments.'],
  ['Patron', 'A ceremonial officer elected by the Annual General Assembly.'],
  ['Board of Trustees', 'Advises on strategic plans, budgets and work plans, and supervises. It sits twice a year.'],
  ['Executive Committee', 'Gives policy, leadership and direction; approves the budget, audited accounts and annual plan; recruits staff.'],
  ['Secretariat', 'Headed by the Coordinator, the accounting officer.'],
];
export const committee: { name: string; role: string }[] = [
  { name: 'Hon. Mercy Kanyesigye', role: 'Chairperson; National Female Youth Member of Parliament' },
  ...['Vice Chairperson', 'General Secretary', 'Treasurer', 'Publicity Secretary', 'Regional member', 'Regional member', 'Regional member', 'Regional member'].map((role) => ({ name: '[Name]', role })),
];
// Proposed in the draft Blueprint, pending approval. Always label them so.
export const departments: { name: string; portfolio: string }[] = [
  { name: 'Economic Empowerment', portfolio: 'Agro-industrialisation, manufacturing, services, entrepreneurship, skills and market access' },
  { name: 'Innovation and Digital Economy', portfolio: 'ICT, AI, emerging technologies, digital skills, innovation and technology policy' },
  { name: 'Governance and Accountability', portfolio: 'Civic education, youth participation, parliamentary engagement, and monitoring government programmes and budgets' },
  { name: 'Social Protection and Rights', portfolio: 'Trafficking and exploitation, youth health, HIV, reproductive health and women’s rights' },
  { name: 'Legal, Partnerships and External Affairs', portfolio: 'Legal and legislative support, partnerships, resource mobilisation and compliance' },
];
export const pillars: [string, string][] = [
  ['Research, evidence and legislative support', 'Turn evidence into legislative, policy and parliamentary action across all youth priority areas.'],
  ['Civic voice and youth participation', 'Strengthen civic education, participation, petitions, leadership and engagement with Parliament.'],
  ['Youth economic empowerment', 'Advance youth participation in agriculture, manufacturing, services, entrepreneurship, skills and the digital economy.'],
  ['Government accountability and transparency', 'Monitor government programmes, public resources and youth outcomes, and strengthen protection and health accountability.'],
];
export const priorityAreas = [
  'Agro-industrialisation, value addition and sustainable agriculture',
  'Manufacturing and industrialisation',
  'Services, entrepreneurship and the modern economy',
  'ICT, AI and emerging technologies',
  'Youth leadership, governance and parliamentary participation',
  'Protection from trafficking, sexual exploitation and related vulnerabilities',
  'Youth health, HIV, reproductive health and women’s rights',
  'Monitoring government programmes and their impact on youth',
];
