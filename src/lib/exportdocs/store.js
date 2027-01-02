import 'server-only';
import crypto from 'crypto';
import { jsonFile } from '@/lib/jsonFile';
import { sb, usingDatabase } from '@/lib/forms/store';

// Export-document shipments and masters. Both live in the Supabase table `shipments` (docs/export-docs-setup.md):
// masters are rows whose data has rec = 'master'. Without the database, a local JSON file (localhost only).
const file = jsonFile('shipments.json', () => []);

const toShipment = (row) => ({ ...row.data, id: row.id, createdAt: row.created_at, updatedAt: row.updated_at });

async function listRows(master) {
  if (usingDatabase) return sb(`shipments?select=id,data,created_at,updated_at&data->>rec=${master ? 'eq.master' : 'is.null'}&order=updated_at.desc`);
  return (await file.read()).filter((r) => (r.data.rec === 'master') === master).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

export async function listShipments() {
  return (await listRows(false)).map(toShipment);
}

/** Every master, newest first: { id, type, ...fields }. */
export async function listMasters() {
  return (await listRows(true)).map((r) => { const { rec: _r, ...m } = r.data; return { ...m, id: r.id }; });
}
export async function saveMaster(id, type, fields) {
  const { id: _i, rec: _r, type: _t, ...clean } = fields;
  return saveShipment(id, { ...clean, rec: 'master', type });
}

export async function getShipment(id) {
  if (usingDatabase) {
    const rows = await sb(`shipments?id=eq.${encodeURIComponent(id)}&select=id,data,created_at,updated_at`);
    return rows?.[0] ? toShipment(rows[0]) : null;
  }
  const row = (await file.read()).find((r) => r.id === id);
  return row ? toShipment(row) : null;
}

export async function saveShipment(id, data) {
  const { id: _i, createdAt: _c, updatedAt: _u, ...clean } = data;
  const now = new Date().toISOString();
  if (usingDatabase) {
    if (id) {
      await sb(`shipments?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ data: clean, updated_at: now }), headers: { Prefer: 'return=minimal' } });
      return id;
    }
    const rows = await sb('shipments', { method: 'POST', body: JSON.stringify({ data: clean }) });
    return rows[0].id;
  }
  return file.update((rows) => {
    const r = id && rows.find((x) => x.id === id);
    if (r) { r.data = clean; r.updated_at = now; }
    if (id) return id;
    const newId = crypto.randomUUID();
    rows.push({ id: newId, data: clean, created_at: now, updated_at: now });
    return newId;
  });
}

export async function deleteShipment(id) {
  if (usingDatabase) return sb(`shipments?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });
  return file.update((rows) => {
    const i = rows.findIndex((r) => r.id === id);
    if (i >= 0) rows.splice(i, 1);
  });
}
