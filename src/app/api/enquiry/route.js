import { biginConfigured, saveEnquiry } from '@/lib/bigin';
import { limited } from '@/lib/rateLimit';
import { readJson } from '@/lib/readJson';

// Receives a copy of each website enquiry and saves it in Bigin. The email to the team is sent separately by the
// browser, so a failure here never loses an enquiry.
const LIMITS = {
  reference: 20, name: 100, company: 120, email: 100, phone: 30, country: 60, buyerType: 60, products: 2000,
  quantity: 200, packaging: 60, incoterm: 40, courier: 60, port: 250, message: 4000, language: 5,
};

const reply = (ok, status) => Response.json({ ok }, { status });

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || URL.parse(origin)?.host !== request.headers.get('host')) return reply(false, 403);
  if (await limited('enquiry', 5, 10 * 60e3)) return reply(false, 429);

  const body = await readJson(request, 20000);
  if (!body) return reply(false, 400);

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
