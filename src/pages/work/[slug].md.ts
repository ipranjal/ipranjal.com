import type { APIRoute } from 'astro';
import { markdownResponse, workCaseStudyMarkdown } from '../../lib/agent-text';
import { workPages } from '../../lib/work';

export async function getStaticPaths() {
  return (await workPages()).map(entry => ({
    params: { slug: entry.data.slug ?? entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = ({ props }) => markdownResponse(workCaseStudyMarkdown(props.entry));
