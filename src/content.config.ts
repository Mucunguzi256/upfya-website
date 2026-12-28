import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdown = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });
// Keystatic writes empty optional fields as null or ''.
const text = z.string().nullish().transform((v) => v || undefined);

export const collections = {
  // Matches the props of ProgrammeCard, plus what the programme page shows.
  programmes: defineCollection({
    loader: markdown('programmes'),
    schema: z.object({
      title: z.string(),
      order: z.number(),
      status: z.enum(['proposed', 'planned', 'approved', 'running', 'completed']),
      department: text,
      summary: z.string(),
      lead: z.string(),
      meta: text,
      motif: z.boolean().default(false),
      noticeTitle: z.string(),
      notice: z.string(),
      facts: z.array(z.object({ term: z.string(), value: z.string() })).default([]),
      stops: z.array(z.object({ dates: z.string(), place: z.string(), venue: z.string() })).default([]),
    }),
  }),
  news: defineCollection({
    loader: markdown('news'),
    schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), draft: z.boolean().default(false) }),
  }),
  library: defineCollection({
    loader: markdown('library'),
    schema: z.object({
      title: z.string(),
      type: z.enum(['Agenda', 'Report', 'Brief', 'Plan']),
      theme: text,
      year: z.string(),
      summary: z.string(),
      size: z.string().default('[size]'),
      file: text,
    }),
  }),
  pages: defineCollection({
    loader: markdown('pages'),
    schema: z.object({ title: z.string(), lead: z.string() }),
  }),
};
