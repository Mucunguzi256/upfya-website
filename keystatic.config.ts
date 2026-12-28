// Browser editor for the site's content, at /keystatic while `npm run dev` runs.
// Its fields must match src/content.config.ts.
import { collection, config, fields } from '@keystatic/core';

const line = (label: string, description?: string) => fields.text({ label, description });
const lines = (label: string, description?: string) => fields.text({ label, description, multiline: true });
const body = () => fields.mdx({ label: 'Text', extension: 'md' });
const slug = (label = 'Title') => fields.slug({ name: { label, validation: { isRequired: true } } });

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'UPFYA' } },
  collections: {
    news: collection({
      label: 'News', slugField: 'title', path: 'src/content/news/*', format: { contentField: 'content' }, entryLayout: 'content',
      schema: {
        title: slug(),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        summary: lines('Summary', 'One sentence on what happened.'),
        draft: fields.checkbox({ label: 'Draft', description: 'Drafts never appear on the site.', defaultValue: true }),
        content: body(),
      },
    }),
    programmes: collection({
      label: 'Programmes', slugField: 'title', path: 'src/content/programmes/*', format: { contentField: 'content' }, entryLayout: 'form',
      schema: {
        title: slug(),
        order: fields.integer({ label: 'Order', description: 'Lower numbers come first. The home page shows the first four.', validation: { isRequired: true } }),
        status: fields.select({
          label: 'Status', description: 'A programme is planned or proposed until the Forum approves it.', defaultValue: 'planned',
          options: [
            { label: 'Proposed', value: 'proposed' }, { label: 'Planned', value: 'planned' }, { label: 'Approved', value: 'approved' },
            { label: 'Running', value: 'running' }, { label: 'Completed', value: 'completed' },
          ],
        }),
        department: line('Department', 'Leave empty to show [To be confirmed].'),
        summary: lines('Summary', 'One sentence, for the programme’s card.'),
        lead: lines('Opening line', 'Shown under the title.'),
        meta: line('Dates or places', 'Shown on the card, such as June 2027.'),
        motif: fields.checkbox({ label: 'Fire Place circles', description: 'Only for the Youth Fire Place Caravan.' }),
        noticeTitle: line('Notice title'),
        notice: lines('Notice'),
        facts: fields.array(fields.object({ term: line('Label'), value: line('Text') }), { label: 'At a glance', itemLabel: (p) => p.fields.term.value }),
        stops: fields.array(fields.object({ dates: line('Dates'), place: line('Place'), venue: line('Venue') }), { label: 'Stops', itemLabel: (p) => p.fields.place.value }),
        content: body(),
      },
    }),
    library: collection({
      label: 'Library', slugField: 'title', path: 'src/content/library/*', format: { contentField: 'content' }, entryLayout: 'form',
      schema: {
        title: slug(),
        type: fields.select({ label: 'Type', defaultValue: 'Report', options: ['Agenda', 'Report', 'Brief', 'Plan'].map((v) => ({ label: v, value: v })) }),
        theme: line('Theme'),
        year: line('Year'),
        summary: lines('Summary'),
        size: fields.text({ label: 'File size', description: 'Such as 2.1 MB.', defaultValue: '[size]' }),
        file: line('File', 'Path to the PDF, such as /documents/agenda.pdf. Leave empty until it is approved.'),
        content: body(),
      },
    }),
    pages: collection({
      label: 'Pages', slugField: 'title', path: 'src/content/pages/*', format: { contentField: 'content' }, entryLayout: 'content',
      schema: { title: slug(), lead: lines('Opening line'), content: body() },
    }),
  },
});
