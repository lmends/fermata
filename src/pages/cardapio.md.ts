import type { APIRoute } from 'astro';
import { cardapioMd } from '../lib/llms';

export const GET: APIRoute = ({ site }) => cardapioMd(site, import.meta.env.BASE_URL);
