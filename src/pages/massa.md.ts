import type { APIRoute } from 'astro';
import { massaMd } from '../lib/llms';

export const GET: APIRoute = ({ site }) => massaMd(site, import.meta.env.BASE_URL);
