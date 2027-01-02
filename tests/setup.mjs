// Lets plain `node --test` load the site's own modules: the "@/" alias, imports without an extension, JSON, and
// stand-ins for the two Next.js modules that only work inside a request.
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SRC = new URL('../src/', import.meta.url);
const STUBS = {
  'server-only': '',
  'next/headers': 'export const headers = async () => new Headers(globalThis.testHeaders); export const cookies = async () => globalThis.testCookies;',
};

registerHooks({
  resolve(specifier, context, next) {
    if (specifier in STUBS) return { url: `data:text/javascript,${encodeURIComponent(STUBS[specifier])}`, shortCircuit: true };
    if (!specifier.startsWith('@/') && !specifier.startsWith('.')) return next(specifier, context);
    const url = specifier.startsWith('@/') ? new URL(specifier.slice(2), SRC) : new URL(specifier, context.parentURL);
    const hit = ['', '.js', '.mjs', '/index.js'].map((end) => url.href + end).find((u) => /\.\w+$/.test(u) && existsSync(fileURLToPath(u)));
    return hit ? { url: hit, shortCircuit: true } : next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith(SRC.href) && url.endsWith('.json')) return { format: 'module', source: `export default ${readFileSync(fileURLToPath(url), 'utf8')}`, shortCircuit: true };
    if (url.startsWith(SRC.href)) return next(url, { ...context, format: 'module' });
    return next(url, context);
  },
});
