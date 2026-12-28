/** The fixed stage scale of the Youth Legislative Agenda 2026–2031, chapter 9.1. */
export const STAGES = {
  'not-started': { label: 'Not started', tone: 'neutral' },
  notice: { label: 'Notice given', tone: 'info' },
  tabled: { label: 'Tabled', tone: 'info' },
  committee: { label: 'In committee', tone: 'info' },
  reported: { label: 'Reported', tone: 'info' },
  passed: { label: 'Passed or adopted', tone: 'solid' },
  budget: { label: 'Budget line secured', tone: 'solid' },
  execution: { label: 'In execution', tone: 'solid' },
  delivered: { label: 'Delivered', tone: 'good' },
} as const;
export type TrackerStage = keyof typeof STAGES;
export const STAGE_KEYS = Object.keys(STAGES) as TrackerStage[];
export const stageStep = (stage: TrackerStage) => STAGE_KEYS.indexOf(stage);

export const STATUS = {
  'on-track': { label: 'On track', tone: 'good' },
  delayed: { label: 'Delayed', tone: 'progress' },
  blocked: { label: 'Blocked', tone: 'critical' },
} as const;
export type DeliveryState = keyof typeof STATUS;

export const ROLES = { acts: 'Forum acts', pursues: 'Forum pursues', 'makes-case': 'Forum makes the case' } as const;
export type Role = keyof typeof ROLES;

export const PROGRAMME_STATUS = { proposed: 'Proposed', planned: 'Planned', approved: 'Approved', running: 'Running', completed: 'Completed' } as const;
export type ProgrammeStatus = keyof typeof PROGRAMME_STATUS;
