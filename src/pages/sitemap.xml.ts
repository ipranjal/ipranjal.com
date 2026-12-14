import type { APIRoute } from 'astro';
import { publishedWriting } from '../lib/writing';
import { workPages } from '../lib/work';
import { site } from '../data/site';

export const GET: APIRoute = async () => {
  const [writing, projects] = await Promise.all([publishedWriting(), workPages()]);
  const buildDate = new Date().toISOString().slice(0, 10);
  const routes = [
    ...['/', '/work/', '/work-with-me/', '/connect/', '/about/', '/notes/', '/research/', '/agents/', '/privacy/']
      .map(path => ({ path, lastmod: buildDate })),
    ...projects.map(project => ({
      path: `/work/${project.data.slug ?? project.id}/`,
      lastmod: buildDate,
    })),
    ...writing.map(entry => ({
      path: `/notes/${entry.id}/`,
      lastmod: (entry.data.updated ?? entry.data.published).toISOString().slice(0, 10),
    })),
  ];
  const urls = routes.map(({ path, lastmod }) =>
    `<url><loc>${site.url}${path}</loc><lastmod>${lastmod}</lastmod></url>`
  ).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
