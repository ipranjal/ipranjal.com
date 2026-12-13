import type { APIRoute } from 'astro';
import { llmsFullMarkdown, textResponse } from '../lib/agent-text';

export const GET: APIRoute = async () => textResponse(await llmsFullMarkdown());
