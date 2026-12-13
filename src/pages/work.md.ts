import type { APIRoute } from 'astro';
import { markdownResponse, workMarkdown } from '../lib/agent-text';

export const GET: APIRoute = async () => markdownResponse(await workMarkdown());
