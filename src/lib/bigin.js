// Server only: saves a website enquiry in Zoho Bigin as company (Account), person (Contact) and a record in the
// EXPORT SALES pipeline at stage "New Lead". Existing companies and contacts are reused and never overwritten.
// Needs ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN and ZOHO_DC ("in" or "com"); see docs/bigin-setup.md.

const PIPELINE = { id: '7026913000000589054', name: 'EXPORT SALES' };
const SUB_PIPELINE = 'EXPORT SALES Standard';
const STAGE = 'New Lead';
const BUYER_TYPE = {
  'Importer / Distributor': 'Importer', 'Supermarket / Retail chain': 'Supermarket / Retail Chain',
  'Wholesaler / Cash & carry': 'Wholesaler', 'Food manufacturer': 'Manufacturer', 'Restaurant / HoReCa': 'Foodservice / HORECA',
  'Trader / Agent': 'Trading Company', Other: 'Other',
};

export const biginConfigured = () =>
  Boolean(process.env.ZOHO_CLIENT_ID && process.env.ZOHO_CLIENT_SECRET && process.env.ZOHO_REFRESH_TOKEN);

const dc = () => (process.env.ZOHO_DC === 'com' ? 'com' : 'in');
let cached = { token: '', expires: 0 };

async function accessToken() {
  if (cached.token && Date.now() < cached.expires) return cached.token;
  const res = await fetch(`https://accounts.zoho.${dc()}/oauth/v2/token`, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: process.env.ZOHO_CLIENT_ID,
      client_secret: process.env.ZOHO_CLIENT_SECRET,
      refresh_token: process.env.ZOHO_REFRESH_TOKEN,
    }),
    cache: 'no-store',
  });
  const json = await res.json().catch(() => ({}));
  if (!json.access_token) throw new Error(`Zoho token refused: ${json.error || res.status}`);
  cached = { token: json.access_token, expires: Date.now() + 50 * 60 * 1000 };
  return cached.token;
}

async function api(path, body) {
  const res = await fetch(`https://www.zohoapis.${dc()}/bigin/v2/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Zoho-oauthtoken ${await accessToken()}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
  if (res.status === 204) return { data: [] };
  return res.json();
}

// Characters Zoho reads as syntax inside a search criterion.
const esc = (v) => v.replace(/[\\(),]/g, '\\$&');

async function find(module, field, value) {
  const json = await api(`${module}/search?criteria=${encodeURIComponent(`(${field}:equals:${esc(value)})`)}`);
  if (json.status === 'error') throw new Error(`Bigin search ${module}: ${json.code}`);
  return json.data?.[0] || null;
}

// A value Bigin rejects (for example a country that is not in its pick list) must not lose the enquiry,
// so the rejected field is dropped and the record is sent again.
async function create(module, record, required) {
  const rec = Object.fromEntries(Object.entries(record).filter(([, v]) => v !== '' && v != null));
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const json = await api(module, { data: [rec] });
    const row = json.data?.[0] || json;
    if (row.status === 'success') return row.details.id;
    if (row.code === 'DUPLICATE_DATA' && row.details?.id) return row.details.id;
    const bad = row.details?.api_name;
    if (!bad || required.includes(bad) || !(bad in rec)) throw new Error(`Bigin ${module}: ${row.code} ${bad || ''}`);
    delete rec[bad];
  }
  throw new Error(`Bigin ${module}: too many rejected fields`);
}

export async function saveEnquiry(e) {
  const account = await find('Accounts', 'Account_Name', e.company);
  const accountId = account?.id || await create('Accounts', {
    Account_Name: e.company, Phone: e.phone, Country: e.country, Billing_Country: e.country,
    Buyer_Type: BUYER_TYPE[e.buyerType], Lead_Souce: 'Website',
  }, ['Account_Name']);

  const contact = await find('Contacts', 'Email', e.email);
  const parts = e.name.split(/\s+/);
  const last = parts.pop();
  const contactId = contact?.id || await create('Contacts', {
    First_Name: parts.join(' '), Last_Name: last, Email: e.email, Phone: e.phone, Country: e.country,
    Mailing_Country: e.country, Account_Name: { id: accountId },
  }, ['Last_Name']);

  const text = [
    `Website ${e.sample ? 'sample request' : 'quote request'} ${e.reference}${e.language ? ` (${e.language} site)` : ''}`,
    `Name: ${e.name}`, `Company: ${e.company}`, `Email: ${e.email}`, `Phone: ${e.phone || '—'}`,
    `Country: ${e.country}`, `Business type: ${e.buyerType || '—'}`, `Products: ${e.products}`,
    `Total quantity: ${e.quantity || '—'}`, `Packing: ${e.packaging || '—'}`, `Price terms: ${e.incoterm || '—'}`,
    `Courier: ${e.courier || '—'}`, `Port / courier address: ${e.port || '—'}`, `Notes: ${e.message || '—'}`,
  ].join('\n');

  return create('Pipelines', {
    Deal_Name: `${e.company} ${e.country} (${e.reference})`.slice(0, 120),
    Pipeline: PIPELINE, Sub_Pipeline: SUB_PIPELINE, Stage: STAGE,
    Account_Name: { id: accountId }, Contact_Name: { id: contactId },
    Description: text,
    Enquiry_Type: e.sample ? 'Sample Enquiry' : contact ? 'Repeat Enquiry' : 'New Enquiry',
    Buyer_Source: 'Website', Buyer_Email: e.email, Buyer_WhatsApp: e.phone, Contact_Person: e.name,
    Buyer_Country: e.country, Buyer_Type: BUYER_TYPE[e.buyerType],
    Destination_Port: e.sample ? '' : e.port.slice(0, 250),
    Incoterms: ['FOB', 'CFR', 'CIF'].find((t) => e.incoterm.startsWith(t)),
    Packing_Requirement: e.packaging, Sample_Required: e.sample ? 'Yes' : '',
  }, ['Deal_Name', 'Stage', 'Sub_Pipeline', 'Pipeline']);
}
