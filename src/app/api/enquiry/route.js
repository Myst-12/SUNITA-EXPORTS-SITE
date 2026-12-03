import { biginConfigured, saveEnquiry } from '@/lib/bigin';

// Receives a copy of each website enquiry and saves it in Bigin. The email to the team is sent separately by the
// browser, so a failure here never loses an enquiry.
const LIMITS = {
  reference: 20, name: 100, company: 120, email: 100, phone: 30, country: 60, buyerType: 60, products: 2000,
  quantity: 200, packaging: 60, incoterm: 40, courier: 60, port: 250, message: 4000, language: 5,
};

// Basic flood protection, per server instance.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  if (hits.size > 1000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}

const reply = (ok, status) => Response.json({ ok }, { status });

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || URL.parse(origin)?.host !== request.headers.get('host')) return reply(false, 403);
  if (limited(request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown')) return reply(false, 429);

  const raw = await request.text();
  if (raw.length > 20000) return reply(false, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return reply(false, 400); }

  const e = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, String(body?.[k] ?? '').trim().slice(0, max)]));
  e.sample = body?.sample === true;
  if (!e.name || !e.company || !e.country || !e.products || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) return reply(false, 400);

  if (!biginConfigured()) return reply(false, 503);
  try {
    await saveEnquiry(e);
    return reply(true, 200);
  } catch (err) {
    // Reference and error code only: no buyer details in the logs.
    console.error(`Bigin save failed for ${e.reference}: ${err.message}`);
    return reply(false, 502);
  }
}
