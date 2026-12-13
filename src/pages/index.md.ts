import type { APIRoute } from 'astro';
import { homeMarkdown, markdownResponse } from '../lib/agent-text';

export const GET: APIRoute = async () => markdownResponse(await homeMarkdown());
