export const SECTIONS = [
  ['About', '/about'],
  ['Legislative Agenda', '/agenda'],
  ['Take part', '/take-part'],
  ['Our work', '/our-work'],
  ['Library', '/library'],
  ['News', '/news'],
] as const;
export type Section = (typeof SECTIONS)[number][1];

export const FOOTER: [string, [string, string][]][] = [
  ['The Forum', [['About', '/about'], ['Leadership', '/about/leadership'], ['How the Forum works', '/about/how-we-work'], ['Partners', '/about/partners']]],
  ['The Agenda', [['Legislative Agenda', '/agenda'], ['Scorecard', '/agenda/scorecard'], ['Priority Bills and motions', '/agenda/bills'], ['Champions', '/agenda/champions']]],
  ['Take part', [['Raise an issue', '/take-part/raise-an-issue'], ['Programmes', '/our-work/programmes'], ['Library', '/library'], ['News', '/news']]],
  ['This website', [['About this website', '/about-this-website'], ['Accessibility', '/accessibility'], ['Privacy', '/privacy'], ['Contact', '/contact']]],
];
