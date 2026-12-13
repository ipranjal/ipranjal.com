import type { APIRoute } from 'astro';
import { llmsIndexMarkdown, textResponse } from '../lib/agent-text';

export const GET: APIRoute = async () => textResponse(await llmsIndexMarkdown());
