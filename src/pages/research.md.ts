import type { APIRoute } from 'astro';
import { markdownResponse, researchMarkdown } from '../lib/agent-text';

export const GET: APIRoute = async () => markdownResponse(await researchMarkdown());
