import { getCollection, type CollectionEntry } from 'astro:content';

/** Every case study in src/content/work/, in the order set in the editor */
export const getProjects = async () =>
  (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);

/** "Company 2025", skipping whichever part is empty */
export const byline = ({ company, year }: CollectionEntry<'work'>['data']) =>
  [company, year].filter(Boolean).join(' ');
