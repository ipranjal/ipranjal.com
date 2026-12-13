import type { APIRoute } from 'astro';
import { agentsMarkdown, markdownResponse } from '../lib/agent-text';

export const GET: APIRoute = () => markdownResponse(agentsMarkdown());
