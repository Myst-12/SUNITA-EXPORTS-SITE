# Security

What the site already does, and what only the server owner can do. Nothing here makes a website
impossible to hack; the aim is that every easy way in is shut and the hard ones leave traces.

## In the code

| Protection | Where | What it stops |
|---|---|---|
| Content-Security-Policy naming every allowed source | `next.config.mjs` | An injected script cannot load from an outside domain, no plugin content, no `<base>` hijack, forms can only post to us or Web3Forms |
| `frame-ancestors 'self'` and `X-Frame-Options` | `next.config.mjs` | Another site cannot frame our pages and pass them off as its own |
| HSTS, two years, with subdomains | `next.config.mjs` | No downgrade to plain HTTP, on any subdomain |
| `Cross-Origin-Resource-Policy: same-site` on `/images/*` | `next.config.mjs` | Other websites cannot hotlink our photographs |
| `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `X-Permitted-Cross-Domain-Policies` | `next.config.mjs` | MIME sniffing, leaking full URLs to other sites, camera/mic/location requests, cross-window attacks, old Flash-era policy files |
| Clone guard | `src/app/(site)/layout.js` | A copy of a page served from another domain sends the visitor to the real site. A copier who strips the script defeats it, so treat it as a deterrent |
| Admin behind a signed, httpOnly cookie; every page and action re-checks | `src/lib/forms/auth.js`, `src/app/(site)/admin/actions.js` | Admin pages opening for anyone who knows the address |
| Logins, sign-ups, orders, form posts and enquiries limited per address (orders: per buyer) | `src/lib/rateLimit.js` | Password guessing and form spam. The caller's address is read from the **last** `X-Forwarded-For` entry, the one Caddy itself adds; the first entry can be forged by the caller |
| `noindex` on `/admin/`, `/account/`, `/order/`, `/f/`, plus robots.txt | `next.config.mjs`, robots | Private areas appearing in search results |
| No secrets in the repository; `.env*` ignored | `.gitignore` | Keys leaking through the public GitHub repo |
| Security contact | `public/.well-known/security.txt` | A researcher who finds something has somewhere to send it |

### Known package advisories

None on 2 January 2027 (`npm audit`). `overrides` in `package.json` lifts two packages inside `exceljs`
(`unzipper`, `uuid`) to fixed versions, because exceljs itself has had no release since. Remove them when it does.

### Tests

`npm test` covers the login redirect, the limiter, passwords, upload limits, the file storage, and that every admin
page and action checks the login. `npm run test:site` opens every page of a running copy. Both run on GitHub for
every pull request (`.github/workflows/test.yml`).

## On the server

The server checklist is kept outside this repository, because the repository is public.

## Copying

A public website can always be read, and anything a browser can render can be copied. What is
possible is to make copies useless and removable:

- Every page carries a canonical link back to `www.sunitaexports.com`, so a copied page tells Google
  that we are the original.
- The clone guard above bounces visitors off lazy mirrors.
- Hotlinking our photographs is blocked, so a copy has to host its own images.
- When a copy appears, the route is Google's copyright removal form for the search results and the
  host's abuse address for the site itself. Keep the dated screenshots.
