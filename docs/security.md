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
| Login limited to 8 tries per address per 15 minutes, form posts to 10 per 10 minutes | `src/lib/rateLimit.js` | Password guessing and form spam. The caller's address is read from the **last** `X-Forwarded-For` entry, the one Caddy itself adds; the first entry can be forged by the caller |
| `noindex` on `/admin/`, `/account/`, `/order/`, `/f/`, plus robots.txt | `next.config.mjs`, robots | Private areas appearing in search results |
| No secrets in the repository; `.env*` ignored | `.gitignore` | Keys leaking through the public GitHub repo |
| Security contact | `public/.well-known/security.txt` | A researcher who finds something has somewhere to send it |

### Known package advisories, and why they stand

- `exceljs` → `unzipper` "Zip Slip": only reachable when *reading* a zip. The site only ever
  **writes** workbooks, so the path cannot be hit. The suggested fix is a downgrade to exceljs 1.x,
  which would break the export files. Left as is, on purpose.
- `sharp` → libvips CVEs: sharp runs only at build time, over our own image files, never over
  anything a visitor uploads. The fix is a major-version jump that would risk the deploy for no real
  gain here. Worth doing at the next planned dependency update, not as an emergency.

## On the server (owner only)

In the order that buys the most safety per minute spent.

1. **Put Cloudflare in front (free).** Add the domain, move the nameservers from
   `lab1/lab2.fireflysolutions.in`, set SSL to Full (strict), turn on Always Use HTTPS, Bot Fight
   Mode, and a rate-limit rule on `/admin/*`. It absorbs floods, hides the Oracle address
   (130.210.28.249) and gives DNSSEC. Afterwards, let the Oracle firewall accept ports 80 and 443
   **only from Cloudflare's address ranges**, so nobody can reach the server directly.
2. **Lock SSH.** Keys only (`PasswordAuthentication no`, `PermitRootLogin no` in
   `/etc/ssh/sshd_config`), then `sudo systemctl restart ssh`. Install fail2ban. Keep the Oracle
   Cloud security list and the host firewall to ports 22, 80 and 443.
3. **Automatic security updates.** `sudo apt install unattended-upgrades` and enable it, so the
   kernel and Caddy are patched without anyone remembering to.
4. **Back up the enquiry data.** Buyer enquiries live in `.data/forms.json` next to the app, not in
   a database. A nightly copy off the machine (and an Oracle boot-volume backup) is the difference
   between a bad day and losing every enquiry ever received.
5. **Change the admin password to something long and random** and keep it only in the server's
   `.env` (owner-readable, `chmod 600`). One shared password protects every admin tool.
6. **Turn on two-factor authentication** for GitHub, the domain registrar, Zoho and the Google
   account, and switch on the registrar's transfer lock. A stolen registrar login loses the domain,
   which is worse than any bug in this code.
7. **Make the GitHub repository private, or accept that the whole site's logic is public.** There
   are no secrets in it, but it is a map of every route and check.
8. **Tighten DMARC.** It is `p=none` today, so anyone can send mail that looks like
   `@sunitaexports.com` to buyers. Read the reports already arriving at alok@, then move to
   `p=quarantine`, and later `p=reject`, once Zoho's DKIM and SPF line up.

## Copying

A public website can always be read, and anything a browser can render can be copied. What is
possible is to make copies useless and removable:

- Every page carries a canonical link back to `www.sunitaexports.com`, so a copied page tells Google
  that we are the original.
- The clone guard above bounces visitors off lazy mirrors.
- Hotlinking our photographs is blocked, so a copy has to host its own images.
- When a copy appears, the route is Google's copyright removal form for the search results and the
  host's abuse address for the site itself. Keep the dated screenshots.
