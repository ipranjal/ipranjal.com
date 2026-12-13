import type { APIRoute } from 'astro';
import { aboutMarkdown, markdownResponse } from '../lib/agent-text';

export const GET: APIRoute = () => markdownResponse(aboutMarkdown());
