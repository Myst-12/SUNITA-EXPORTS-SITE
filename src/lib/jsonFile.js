import { promises as fs } from 'fs';
import path from 'path';

// Next.js may load this module more than once, so the queues live on globalThis.
const queues = (globalThis.__jsonFileQueues ||= new Map());

/** A small JSON file in .data/ used as a database. Reads and changes wait for each other, and a change replaces the file
 *  in one step: two buyers sending at the same moment must not overwrite each other, or read a half-written file and save
 *  an empty one. (Windows also refuses to replace a file while it is being read.) */
export function jsonFile(name, empty) {
  const file = path.join(process.cwd(), '.data', name);

  const queued = (task) => {
    const run = (queues.get(file) || Promise.resolve()).then(task);
    queues.set(file, run.catch(() => {}));
    return run;
  };

  const load = async () => {
    try {
      return JSON.parse(await fs.readFile(file, 'utf8'));
    } catch (e) {
      if (e.code === 'ENOENT') return empty(); // not created yet; a damaged file must throw, not be replaced by an empty one
      throw e;
    }
  };

  /** Reads the data, lets `change` edit it in place, saves it, and returns what `change` returned. */
  const update = (change) => queued(async () => {
    const db = await load();
    const result = change(db);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(`${file}.tmp`, JSON.stringify(db, null, 2));
    await fs.rename(`${file}.tmp`, file);
    return result;
  });

  return { read: () => queued(load), update };
}
