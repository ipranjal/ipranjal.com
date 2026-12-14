import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    seo_title: z.string().min(1).max(60).optional(),
    description: z.string().min(1),
    card_title: z.string().min(1).optional(),
    card_description: z.string().min(1).optional(),
    author: z.literal('Pranjal Pandey').default('Pranjal Pandey'),
    tags: z.array(z.string().min(1)).default([]),
    topics: z.array(z.enum(['Architecture', 'Document Intelligence', 'Agentic AI', 'AWS', 'Azure'])),
    cloud: z.enum(['aws', 'azure', 'both', 'none']),
    problem: z.string().min(1),
    diagram: z.object({
      illustration: z.string().min(1),
      alt: z.string().min(1),
      caption: z.string().min(1),
    }),
    cover: z.object({ image: image(), alt: z.string().min(1) }),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string().min(1),
    status: z.enum(['preprint', 'peer-reviewed']),
    url: z.url(),
    authors: z.array(z.string().min(1)).min(1),
    published: z.coerce.date(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    slug: z.string().min(1).optional(),
    oneLiner: z.string().min(1),
    cardLine: z.string().min(1).optional(),
    category: z.enum(['AI', 'Fintech', 'Social', 'Foodtech', 'HealthTech', 'Platforms', 'IoT', 'On-demand', 'Open source']),
    tags: z.array(z.string().min(1)).default([]),
    role: z.string().min(1).optional(),
    years: z.string().min(1).optional(),
    url: z.url().optional(),
    stack: z.array(z.string().min(1)).default([]),
    featured: z.boolean().default(false),
    order: z.number().int(),
    hasPage: z.boolean().default(true),
    overview: z.string().min(1).optional(),
    problem: z.string().min(1).optional(),
    features: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).max(4).default([]),
    architecture: z.object({
      illustration: z.string().min(1),
      alt: z.string().min(1),
      caption: z.string().min(1),
    }).optional(),
    whatIDid: z.array(z.string().min(1)).max(4).default([]),
    outcomes: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).default([]),
    quote: z.object({ text: z.string().min(1), name: z.string().min(1), role: z.string().min(1) }).optional(),
    hero: z.object({
      image: image(),
      alt: z.string().min(1),
      device: z.enum(['laptop', 'phone']),
      framed: z.boolean(),
    }).optional(),
    gallery: z.array(z.object({ image: image(), alt: z.string().min(1), device: z.enum(['laptop', 'phone']) })).default([]),
    status: z.string().min(1).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, research, work };
