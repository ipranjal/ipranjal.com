import type { APIRoute } from 'astro';
import { markdownResponse, noteMarkdown } from '../../lib/agent-text';
import { publishedWriting } from '../../lib/writing';

export async function getStaticPaths() {
  const entries = await publishedWriting();
  return entries.map(entry => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = ({ props }) => markdownResponse(noteMarkdown(props.entry));
