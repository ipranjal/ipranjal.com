import type { APIRoute } from 'astro';
import { markdownResponse, workWithMeMarkdown } from '../lib/agent-text';

export const GET: APIRoute = () => markdownResponse(workWithMeMarkdown());
