import { getCollection } from 'astro:content';

export async function allWork() {
  const entries = await getCollection('work', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function featuredWork() {
  return (await allWork()).filter(entry => entry.data.featured);
}

export async function workPages() {
  return (await allWork()).filter(entry => entry.data.hasPage);
}
