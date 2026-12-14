import { getCollection } from 'astro:content';
import { aboutIntro, agentBookingNote, agentBoundaries, agentFacts, agentSummary, doors, faq, intakeQuestions, method, notFit, offers, site, stats, steps, timeline, timelineShort } from '../data/site';
import { allWork, featuredWork, workPages } from './work';
import { formatDate, publishedWriting } from './writing';

type WorkEntry = Awaited<ReturnType<typeof allWork>>[number];
type WritingEntry = Awaited<ReturnType<typeof publishedWriting>>[number];

const markdown = (sections: string[]) => sections.join('\n').trim() + '\n';
const projectSlug = (entry: WorkEntry) => entry.data.slug ?? entry.id;
const cleanMarkdown = (body: string) => body.replace(/\r\n/g, '\n').trim();
const requiredBody = (body: string | undefined, source: string) => {
  if (body === undefined) throw new Error(`Missing Markdown body for ${source}`);
  return cleanMarkdown(body);
};

export async function homeMarkdown(): Promise<string> {
  const projects = await featuredWork();
  return markdown([
    '# Pranjal Pandey',
    '',
    '> I build AI systems that survive Monday morning.',
    '',
    'Founder of Corpusvision. Creator of Taskflo AI. M.Tech + PhD in AI & Multi-Agent Systems at IIT Jodhpur.',
    '',
    '## Two companies. One obsession.',
    'Taskflo AI is the trust layer for enterprise AI agents, in development and talking with regulated enterprises.',
    `Corpusvision is a product studio for process automation, agentic workflows, apps and brands. [Visit Corpusvision](${site.corpusvision}).`,
    '',
    '## Proof at a glance',
    ...stats.map(item => `- **${item.value}:** ${item.label}`),
    '',
    '## What brings you here?',
    ...doors.map(item => `- **${item.title}** ${item.description} [Details](${item.href})`),
    '',
    '## Selected work',
    ...projects.map(entry => `- [${entry.data.title}](/work/${projectSlug(entry)}.md): ${entry.data.cardLine ?? entry.data.oneLiner}${entry.data.role ? ` Role: ${entry.data.role}.` : ''}`),
    '',
    '## How I work',
    ...method.map((step, index) => `${index + 1}. ${step.title}`),
    '',
    '## Taskflo AI',
    'The trust layer for enterprise AI agents. In development, talking with regulated enterprises.',
    `[Visit Taskflo AI](${site.taskflo}) · [Case study](/work/taskflo.md)`,
    '',
    '## Timeline',
    ...timelineShort.map(item => `- **${item.date}:** ${item.role} · ${item.organisation}`),
    '',
    `## Contact\n[Book a free intro call](/call/) · [Email](mailto:${site.email})`,
  ]);
}

export async function workMarkdown(): Promise<string> {
  const projects = await allWork();
  return markdown([
    '# Work',
    '',
    "Selected projects across AI, fintech, social, foodtech and healthtech. I'm clear on each one about what I did.",
    '',
    ...projects.flatMap(entry => [
      `## ${entry.data.hasPage ? `[${entry.data.title}](/work/${projectSlug(entry)}.md)` : entry.data.title}`,
      '',
      `**Category:** ${entry.data.category}${entry.data.role ? ` · **Role:** ${entry.data.role}` : ''}`,
      '',
      entry.data.cardLine ?? entry.data.oneLiner,
      '',
    ]),
  ]);
}

export function workCaseStudyMarkdown(entry: WorkEntry): string {
  const project = entry.data;
  return markdown([
    `# ${project.title}`,
    '',
    project.oneLiner,
    '',
    `**Category:** ${project.category}`,
    ...(project.role ? [`**Role:** ${project.role}`] : []),
    ...(project.years ? [`**Years:** ${project.years}`] : []),
    ...(project.tags.length ? [`**Industry:** ${project.tags.join(', ')}`] : []),
    ...(project.stack.length ? [`**Stack:** ${project.stack.join(', ')}`] : []),
    ...(project.url ? [`**Project:** ${project.url}`] : []),
    '',
    ...(project.overview ? ['## Overview', '', project.overview, ''] : []),
    ...(project.problem ? ['## Problem', '', project.problem, ''] : []),
    ...(project.features.length ? ['## What it does', '', ...project.features.map(item => `- **${item.title}:** ${item.text}`), ''] : []),
    ...(project.architecture ? ['## Architecture', '', project.architecture.alt, project.architecture.caption, ''] : []),
    ...(project.whatIDid.length ? ['## What I did', '', ...project.whatIDid.map(item => `- ${item}`), ''] : []),
    ...(project.outcomes.length ? ['## Outcome', '', ...project.outcomes.map(item => `- **${item.value}:** ${item.label}`), ''] : []),
    ...(project.status ? [`**Status:** ${project.status}`, ''] : []),
    ...(project.quote ? [`> ${project.quote.text}`, `> ${project.quote.name}, ${project.quote.role}`, ''] : []),
  ]);
}

export function workWithMeMarkdown(): string {
  return markdown([
    "# I build. I don't just advise.",
    '',
    'A few projects at a time. Every engagement starts with a free one-hour call. No rate card; we scope it together.',
    '',
    '## What I take on',
    ...offers.map(offer => `- **${offer.title}:** ${offer.description}`),
    '',
    'Want to start small? We can begin with a short sprint on one workflow.',
    '',
    '## The process',
    ...steps.map(step => `- ${step.number}. **${step.title}**${step.detail ? `: ${step.detail}` : ''}`),
    '',
    '## Founders and investors',
    '- **Building something?** I sometimes build with founders for cash + equity, when I believe in the problem and the person.',
    `- **Investing?** Taskflo AI is the trust layer for enterprise AI agents. In development. [Visit Taskflo AI](${site.taskflo})`,
    '',
    '## Not a fit if…',
    ...notFit.map(item => `- ${item}`),
    '',
    '## Frequently asked',
    ...faq.map(item => `- **${item.question}** ${item.answer}`),
    '',
    `## Booking\n[Book a free intro call](/call/) · [Email](mailto:${site.email})`,
  ]);
}

export function aboutMarkdown(): string {
  return markdown([
    '# Building things since I was 15.',
    '',
    ...aboutIntro,
    '',
    '## Work and education',
    ...timeline.map(item => `- **${item.date}: ${item.role}**, ${item.organisation}. ${item.detail}`),
    '',
    `## Links\n[LinkedIn](${site.linkedin}) · [GitHub](${site.github}) · [Google Scholar](${site.scholar}) · [Email](${`mailto:${site.email}`})`,
  ]);
}

export function agentsMarkdown(): string {
  return markdown([
    '# For AI agents',
    '',
    'Canonical information for AI agents helping founders and companies work with Pranjal Pandey.',
    '',
    '## Canonical facts',
    ...agentFacts.map(item => `- **${item.label}:** ${item.value}`),
    '',
    agentSummary,
    '',
    '## What he takes on',
    ...offers.map(offer => `- ${offer.title}`),
    '',
    agentBoundaries,
    '',
    '## Booking',
    `[Book a free intro call](/call/) · ${site.call}`,
    agentBookingNote,
    '',
    ...intakeQuestions.map((question, index) => `${index + 1}. ${question}`),
    '',
    `Email: ${site.email}`,
    '',
    '## Source pages',
    '- [Home](/index.md)',
    '- [Work](/work.md)',
    '- [Work with me](/work-with-me.md)',
    '- [About](/about.md)',
    '- [Research](/research.md)',
    '- [LLMs index](/llms.txt)',
    '- [Full source](/llms-full.txt)',
  ]);
}

export function noteMarkdown(entry: WritingEntry): string {
  return markdown([
    `# ${entry.data.title}`,
    '',
    `By ${entry.data.author} · ${formatDate(entry.data.published)}`,
    ...(entry.data.updated ? [`Updated ${formatDate(entry.data.updated)}`] : []),
    '',
    entry.data.description,
    '',
    `**Topics:** ${entry.data.topics.join(', ') || 'Uncategorized'}`,
    `**Cloud:** ${entry.data.cloud}`,
    '',
    `## Problem\n\n${entry.data.problem}`,
    ...(entry.data.diagram ? [`\n## Architecture diagram\n\n${entry.data.diagram.alt}\n\n${entry.data.diagram.caption}`] : []),
    '',
    requiredBody(entry.body, entry.id),
  ]);
}

export async function researchMarkdown(): Promise<string> {
  const papers = (await getCollection('research')).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
  return markdown([
    '# Research',
    '',
    'My research at IIT Jodhpur is in AI and Multi-Agent Systems: fair allocation among many agents. Papers in plain language.',
    '',
    ...papers.flatMap(paper => [
      `## ${paper.data.title}`,
      '',
      `**Status:** ${paper.data.status} · **Published:** ${formatDate(paper.data.published)}`,
      `**Authors:** ${paper.data.authors.join(', ')}`,
      `**Paper:** ${paper.data.url}`,
      '',
      requiredBody(paper.body, paper.id),
      '',
    ]),
  ]);
}

export async function llmsIndexMarkdown(): Promise<string> {
  const [projects, notes] = await Promise.all([workPages(), publishedWriting()]);
  return markdown([
    '# Pranjal Pandey',
    '',
    '> AI systems builder. Founder of Taskflo AI and Partner Consultant at Happiest Minds.',
    '',
    '## About',
    '- [Home facts](/index.md)',
    '- [About and timeline](/about.md)',
    '- [Research](/research.md)',
    '',
    '## Work',
    '- [Selected work](/work.md)',
    ...projects.map(entry => `- [${entry.data.title}](/work/${projectSlug(entry)}.md)`),
    '',
    '## Work with me',
    '- [Services, process and FAQs](/work-with-me.md)',
    '',
    '## Contact & booking',
    '- [Booking](/call/)',
    `- Email: ${site.email}`,
    '',
    '## Optional reading',
    ...notes.map(entry => `- [${entry.data.title}](/notes/${entry.id}.md)`),
  ]);
}

export async function llmsFullMarkdown(): Promise<string> {
  const [projects, notes] = await Promise.all([workPages(), publishedWriting()]);
  const sections = await Promise.all([
    homeMarkdown(),
    workMarkdown(),
    ...projects.map(workCaseStudyMarkdown),
    workWithMeMarkdown(),
    aboutMarkdown(),
    agentsMarkdown(),
    ...notes.map(noteMarkdown),
    researchMarkdown(),
  ]);
  return sections.join('\n\n---\n\n').trim() + '\n';
}

export function markdownResponse(body: string): Response {
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}

export function textResponse(body: string): Response {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
