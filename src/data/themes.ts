// The Agenda's seven chapters. Wording follows the Legislative Agenda 2026–2031, chapters 1 to 7.
export interface Theme {
  number: number; name: string; blurb: string;
  aim: string; judged: string;
  /** What Government has already committed to on this theme, as the Agenda records it. */
  commitment: string;
  sections: Record<string, string>;
}
export const themes: Theme[] = [
  {
    number: 1, name: 'Human capital development',
    blurb: 'Schooling, skills, health, drug abuse, teenage pregnancy, jobs, sport and the creative arts',
    aim: 'The Forum will work towards a generation that completes school, stays healthy, acquires usable skills and moves into decent work.',
    judged: 'Retention in school, the reach of youth-friendly health services, and the number of young people moving from training into placement.',
    commitment: 'The 2026–2031 NRM Manifesto commits Government to continued curriculum reform, free education under UPE, USE and UPOLET, greater investment in technical and vocational training, mental health staff for district hospitals, stronger reproductive, maternal, adolescent and child health, and regional creative hubs.',
    sections: { '1.1': 'Access to education and skilling', '1.2': 'Access to health care', '1.3': 'Drug and substance abuse', '1.4': 'Teenage pregnancy, child marriage and reproductive health', '1.5': 'Employment creation and livelihoods', '1.6': 'Sports and the creative arts' },
  },
  {
    number: 2, name: 'Governance, security and access to justice',
    blurb: 'Youth participation, peace and security, and the rule of law',
    aim: 'The Forum will work towards a political and legal order in which young people take part on equal terms, are protected from violence and radicalisation, and can reach justice without prohibitive cost.',
    judged: 'The resources reaching youth structures, the cost of standing for office, and the accessibility of the courts.',
    commitment: 'The 2026–2031 NRM Manifesto commits Government to supporting youth participation in policy and decision-making at all levels, affirmative action in all organs of Government, mass civic education by the Electoral Commission, timely resolution of electoral disputes, continued support to the Inter-Party Organisation for Dialogue, and accountability barazas.',
    sections: { '2.1': 'Youth political participation', '2.2': 'Peace and security', '2.3': 'Rule of law, good governance and access to justice' },
  },
  {
    number: 3, name: 'Agro-industrialisation and the ATMS anchor areas',
    blurb: 'A visible, verifiable youth share of the agro-industrial economy',
    aim: 'The Forum will work towards a share of the agro-industrial economy that is visibly and verifiably held by young people.',
    judged: 'Age-disaggregated reporting on who receives finance, insurance, extension support and market access.',
    commitment: 'The 2026–2031 NRM Manifesto’s unfinished business begins with creating wealth for the 33% of households still in subsistence, adding value to agriculture and minerals before export, and investing in irrigation and fertilisers. The FY2026/27 Budget Execution Circular provides Shs 1.059 trillion for the Parish Revolving Fund.',
    sections: { '3.1': 'Priority actions' },
  },
  {
    number: 4, name: 'Climate change, environment and the green economy',
    blurb: 'Adaptation, green jobs, climate finance and renewable energy',
    aim: 'The Forum will work towards a green transition that creates work and enterprise for young people rather than passing over them.',
    judged: 'Youth employment in the programmes Government is already funding, and the finance reaching youth-led green enterprise.',
    commitment: 'Uganda’s updated Nationally Determined Contributions of 2022 commit the country to a 24.7% emissions reduction by 2030. The Agenda notes that the 2026–2031 NRM Manifesto contains no commitment on green jobs, climate finance, a green taxonomy or climate-responsive budgeting.',
    sections: { '4.1': 'Climate change adaptation', '4.2': 'Green jobs and climate finance', '4.3': 'Renewable energy and the green transition' },
  },
  {
    number: 5, name: 'Digital transformation',
    blurb: 'Cheaper internet, digital skills, e-government and AI policy',
    aim: 'The Forum will work towards a digital economy that young Ugandans can afford to enter, are equipped to work in, and are protected while working in.',
    judged: 'The cost of connectivity, the reach of digital skills programmes, and the number of young people earning in digital, outsourced and remote work.',
    commitment: 'The 2026–2031 NRM Manifesto commits Government to more internet connectivity, cheaper internet particularly for young people, ICT innovation hubs and technology parks, digital government services, smart classrooms, and negotiations with social media companies so that young people can earn from their content. The Agenda notes no commitment to a unified digital identity or to a national policy on artificial intelligence or blockchain.',
    sections: { '5.1': 'Priority actions' },
  },
  {
    number: 6, name: 'Integrated transport infrastructure',
    blurb: 'Skills transfer, road safety, and rail, water and air transport',
    aim: 'The Forum will work towards infrastructure spending that transfers skills, work and contracts to young people.',
    judged: 'Youth employment, apprenticeship and subcontracting on the projects named in the current Budget Execution Circular.',
    commitment: 'The 2026–2031 NRM Manifesto commits Government to completing the Standard Gauge Railway, rehabilitating the Metre Gauge Railway, and constructing the refined products pipeline to remove fuel tankers from the roads.',
    sections: { '6.1': 'Priority actions' },
  },
  {
    number: 7, name: 'Cross-cutting fiscal and accountability measures',
    blurb: 'Youth Budget Tagging, revenue and debt, and defending youth spending',
    aim: 'The Forum will work towards a budget system that can see young people.',
    judged: 'Age-disaggregated data in quarterly budget reporting, and youth-critical spending defended during fiscal consolidation.',
    commitment: 'The FY2026/27 Budget Execution Circular already requires Accounting Officers to collect gender and equity evidence, including sex-disaggregated data, during monitoring and evaluation. It disaggregates by sex and by vulnerable group, but not by age.',
    sections: { '7.1': 'Youth Budget Tagging', '7.2': 'Revenue, tax expenditure and debt', '7.3': 'Defending youth spending within the fiscal rules' },
  },
];
