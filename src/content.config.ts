import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      stack: z.array(z.string()),
      repo: z.url(),
      // Set this once the browser demo is live: it adds the "Try the demo" link.
      demo: z.url().optional(),
      // The project's plot color, as on the moon-base board.
      color: z.string(),
      shots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

const blog = defineCollection({
  // Names starting with "_" are skipped, so _template.md never becomes a page.
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Drafts show in `npm run dev` and are left out of the built site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
