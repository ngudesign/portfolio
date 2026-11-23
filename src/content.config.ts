// Defines what a case study file contains.
// Case studies are edited in Keystatic (localhost:4321/keystatic) and saved as
// .mdoc files in src/content/work/. The file name becomes the web address:
// project-one.mdoc → /work/project-one/
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Keystatic leaves an empty image field out, or sets it to null
const optionalImage = z.string().nullish().transform((v) => v || undefined);
const text = z.string().nullish().transform((v) => v ?? '');

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/work' }),
  schema: z.object({
    // Listing on the Work page
    title: z.string(),
    order: z.number().default(1),            // 1 = first on the Work page
    protected: z.boolean().default(false),   // true = password needed to read it
    cover: optionalImage,                    // image shown on the Work page
    coverAlt: text,

    // Hero
    company: text,
    year: z.coerce.string().default(''),
    summary: text,

    // At a glance
    role: text,
    team: text,
    timeline: text,
    platform: text,

    hero: optionalImage,
    heroAlt: text,
    // The story itself is the file's body (sections, images, quotes, metrics)
  }),
});

export const collections = { work };
