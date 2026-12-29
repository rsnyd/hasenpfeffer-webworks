import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: ['**/*.md', '!**/_*.md'], base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['planned', 'in progress', 'built']),
    summary: z.string(),
    kind: z.string(),
    built_with: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    case_study: z.string().optional(),
    disclaimer: z.string().optional(),
    // Shown by `npm run launch-check`, never on the site.
    todo: z.string().optional(),
  }),
});

const caseStudies = defineCollection({
  loader: md('case-studies'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    lesson: z.string(),
    where: z.string(),
    // 'own work' and 'cleared' are public. 'waiting' stays out of the public site.
    permission: z.enum(['own work', 'cleared', 'waiting']),
    figure: z.object({ from: z.string().optional(), to: z.string(), label: z.string() }).optional(),
    todo: z.string().optional(),
  }),
});

const references = defineCollection({
  loader: md('references'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    company: z.string(),
    order: z.number().default(0),
    // Set to true only once the person has agreed to these exact words.
    agreed: z.boolean(),
  }),
});

export const collections = { projects, 'case-studies': caseStudies, references };
