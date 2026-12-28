import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
// @ts-ignore plain JavaScript shared with scripts/fetch-register.mjs
import * as lib from '../../scripts/register-lib.mjs';
import type { DeliveryState, Role, TrackerStage } from './stages';

export interface Priority {
  id: string; reference: string; title: string; summary: string;
  chapter: string; theme: string; vehicle: string; tier: string;
  role: Role | ''; stage: TrackerStage; champion: string; alternate: string;
  status: DeliveryState | ''; reason: string; last_movement: string; next_step: string; public: string;
}

const data = (name: string) => join(process.cwd(), 'src/data', name);
const live = data('register.live.csv');
const isDownloaded = existsSync(live);

export const columns: string[] = lib.publicColumns(data('register-columns.csv'));
export const priorities = lib.parseRegister(readFileSync(isDownloaded ? live : data('register.csv'), 'utf8'), columns) as unknown as Priority[];
export const vehicles: string[] = lib.VEHICLES;
export const registerCsv: string = lib.toCsv(priorities, columns);

/** True until any priority has moved: pages then show placeholders and the "Sample layout" notice. */
export const isSample = priorities.every((p) => p.stage === 'not-started');

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Kampala' });

export const lastUpdated =
  !isSample && isDownloaded ? formatDate(JSON.parse(readFileSync(data('register.live.meta.json'), 'utf8')).fetchedAt) : '[date]';

export const TBC = {
  champion: '[Assigned by caucus resolution]',
  next: '[Next step from the register]',
  vehicle: '[Vehicle to be confirmed]',
  role: '[Role to be confirmed]',
};

export const byChapter = (chapter: number | string) => priorities.filter((p) => p.chapter === String(chapter));
export const byId = (id: string) => priorities.find((p) => p.id === id);
