import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import { isAdmin, costingTicket } from '@/lib/forms/auth';

// Opens the costing app, already signed in. Without COSTING_SSO_SECRET it opens the app's own login page.
const COSTING_URL = process.env.COSTING_URL || 'https://costing.sunitaexports.com';

export async function GET() {
  if (!(await isAdmin())) redirect('/admin/'); // not built from request.url: behind Caddy that is localhost
  const ticket = costingTicket();
  const res = NextResponse.redirect(ticket ? `${COSTING_URL}/sso/?t=${ticket}` : `${COSTING_URL}/`);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
