import { registerCsv } from '../../lib/register';
export const GET = () => new Response(registerCsv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
