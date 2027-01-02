# Sunita Agri Exports: export catalogue & lead platform

**Live:** [www.sunitaexports.com](https://www.sunitaexports.com)

A full rebuild of the website for **Sunita Agri Exports Pvt. Ltd.**, a Mumbai-based, Govt. Recognised Star Export House shipping Indian spices, rice, pulses, herbs, jaggery and Indian FMCG groceries to 40+ countries since 2010.

It is more than a brochure site. It has:
- a searchable B2B catalogue of 517 export products in 14 categories;
- online ordering for branded Indian FMCG lines, consolidated as part of the same range;
- real translations in five languages;
- buyer guides;
- an admin hub the client runs from their phone: exhibition lead forms, orders, reviews, and a link into the company's export costing software.

---

## At a glance

| | |
|---|---|
| **Pages** | 590+ pages, all statically generated and listed in the sitemap |
| **Products** | 517 export products in 14 categories and 40+ subcategories, each with its own page |
| **FMCG ordering** | Branded Indian FMCG lines by the carton, with buyer accounts and an orders tool. Consolidator and wholesale supplier only, not an authorised distributor for any brand |
| **Content** | Buying guides on the 30 top products, typical specifications for 314 bulk products, 26 buyer-guide blog posts |
| **Spec sheets** | A one-page PDF specification sheet generated for every product |
| **Languages** | Arabic (home, 60 products, Gulf markets, quote form); French, Spanish, German and Russian (main pages and top 10 products); product names in 18 languages for local search |
| **Markets** | 21 export-market pages (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, USA, UK, EU and others) |
| **Lead capture** | Multi-product quote form, WhatsApp everywhere, and an exhibition form builder with QR codes, live dashboard and Excel export |
| **Admin hub** | Event forms, Orders, Reviews, and Costing (opens the company's costing software already signed in) |
| **Stack** | Next.js 16 (App Router), React 19, CSS Modules, Supabase, Resend |

---

## Features

### Product catalogue
- **517 products** across spices, herbs & botanicals, dehydrated onion & garlic, coconut, pulses, rice, flours, oilseeds, coffee, superfoods, animal & bird feed, jaggery & natural sweeteners, raisins and Indian FMCG.
- **A detail page for every product:**
  - botanical name, HS code, forms, grades, packaging, shelf life and origin;
  - related products;
  - conventional, IPM and organic options.
- **Written for buyers:**
  - a unique introduction for every product;
  - typical specifications for 314 bulk products;
  - **buying guides** on the 30 top products (grades, crop calendar, what moves the price).
- **Searchable and filterable** catalogue with a products mega menu and category and subcategory navigation. The full list loads only when the visitor searches or filters, so the page stays light.
- **Downloadable PDF spec sheet** for every product, generated on the server with `pdf-lib`. It carries the company letterhead, product photo, specifications table and contact details.
- **Product names in 18 languages** on every product page (Hindi, Gujarati, Tamil, Arabic, Persian, Chinese, Japanese, Korean, Russian, Turkish and more). They are added to the page's structured data so buyers who search in their own language can find the page.
- **Catalogue data kept in sync** with the client's master Excel sheet of 425+ rows, including validation status.
- **Product photos:** the client's own photography, CC-licensed photos (credited on `/credits`), and AI-generated studio shots for products with no usable photo. Every image was reviewed by hand before use.

### FMCG online ordering (`/fmcg`)
- **Branded Indian FMCG lines** from the client's supplier list, with search and category filters.
- **Buyer accounts.** Passwords are hashed with scrypt, and the buyer stays logged in with a signed httpOnly cookie.
- **Order cards** with quantity in cartons, pack size and brand, a container estimate, and an order review page before sending.
- **Excel download** of each category, or of the whole list.
- **Buyer reviews:** buyers review their orders from their account; reviews the client publishes appear on the homepage.

### Admin hub (`/admin`)
One password-protected dashboard for the client, with a tool for each job and lead numbers at a glance.
- **Password-protected admin** with a signed, httpOnly session cookie, a show/hide-password toggle and rate-limited login.
- **Costing:** opens the company's export costing software, a separate private application at `costing.sunitaexports.com`, already signed in. The admin passes it a one-minute, single-use signed link, so there is no second password, and the admin password never leaves this site.
- **Orders:** FMCG orders placed on the website, with buyer details and an Excel download.
- **Reviews:** approve buyer reviews before they are published.
- **Event forms:** the exhibition lead system below.

### Exhibition lead system (`/admin/forms`)
Built for trade fairs such as Gulfood. The client creates a form on their phone, shows a QR code at the stand, and collects buyer details straight into a database.
- **Form builder:** custom heading, pick from 11 ready-made questions, mark each one required or optional, or add your own questions.
- **QR code** for every form, with a full-screen view to hold up at the stand and a printable PNG download.
- **Public form in 10 languages,** including right-to-left Arabic. Answers are always stored in English, so the Excel export stays readable.
- **Product search** in the visitor's own language, with tap-to-add chips, plus free text for products not in the list.
- **Country-code phone picker** with flags, guessed from the visitor's browser region and the country they choose.
- **Live dashboard for each form:** total leads, leads today, leads per day, top countries, most-requested products and business types.
- **One-tap WhatsApp and email follow-up** from each response, with a pre-written message.
- **Instant lead alert email** to the client for every new entry, sent from `forms@sunitaexports.com`.
- **Thank-you email** to the visitor, with links to the catalogue and WhatsApp.
- **Closing a form emails the Excel file** (`.xlsx`) to the client automatically. It can also be downloaded at any time.
- **Edit, copy and delete forms,** so one exhibition's setup can be reused for the next.
- **Spam protection** (hidden honeypot field), server-side validation, and a "closed form" state.

### Contact & conversion
- **Quote form:**
  - several products in one request, each on its own line;
  - sample requests;
  - a reference number for every enquiry;
  - pre-fills the product when opened from a product page.
- **WhatsApp on every page:** a floating button and links on product pages. Each opens a short, optional quotation form first that pre-fills the WhatsApp message.
- **"Ask a question" helper:** instant answers from the site's own FAQs, company facts and catalogue. It runs in the browser with no AI service and no running cost.
- **Pages for each kind of buyer:** importers, food manufacturers, private label and mixed containers.
- **WhatsApp channel** link in the footer and the social icons.
- **"Save our contact" QR code** in the footer: one scan adds both directors' numbers and email to the buyer's phone.
- **Mixed-container planner** for building a multi-product order and sending it as an enquiry.

### Trust & credibility
- **Certificates page** with scanned PDFs and validity dates: ISO 22000, ISO 9001, Kosher, FSSAI, APEDA (RCMC), Spices Board, One Star Export House and IEC.
- **"Certified & registered" strip** on the homepage. Each certificate opens its PDF.
- **About page:** the company's journey, leadership, how they work and quality control.
- **Infrastructure page:** processing units at Unjha, Guntur and Nizamabad, with the client's own plant photos.
- **Directors' message** section with photos.
- **Verified Google Business Profile and LinkedIn company page,** linked from the site and its structured data.
- **Exhibition highlights:** a swipeable photo strip from trade fairs (Gulfood Dubai, WorldFood Istanbul, Vietfood).
- **Updated downloadable company brochure.**

### Multilingual
- **Real, written translations** instead of machine translation (Google Translate was removed):
  - **Arabic** at `/ar/`: home, products, 60 product pages, Gulf market pages and the quote form, right to left;
  - **French, Spanish, German and Russian:** main pages and the top 10 products.
- **`hreflang` links** across every language version. Each translated page links back to its English page and carries the company schema.
- **Language menu** that links straight to the translated pages.

### SEO
- **Separate landing pages for the searches buyers make:** "Indian grocery exporter", "Indian spices exporter", "Indian FMCG exporter", mixed container and private label.
- **21 export-market pages,** each with that market's import rules, and longer content for the Gulf: ports, documents, labelling and the products that sell there.
- **Blog of 26 buyer guides,** each with cards for the products it covers.
- **Structured data (JSON-LD):** Organization, Product (with names in other languages), FAQ and breadcrumbs.
- **XML sitemap of 590+ URLs,** a `robots.txt` that keeps the admin, form and API pages out of search, and an `llms.txt` for AI assistants that names the only official domain.
- **AI-search visibility:** a company facts page, quick answers and a richer Organization schema, so AI assistants describe the company correctly.
- **301 redirects** for every URL from the old PHP site and for removed products (or `410 Gone` where nothing replaces them), so existing Google rankings carry over.
- **Canonical URLs:** a product listed in two categories still has only one URL.
- **Google Search Console** verified and the sitemap submitted.

### Security
- **Security headers** on every page.
- **Rate limits** on the admin login, buyer accounts and exhibition form submissions.
- **Hidden honeypot field** against spam, and validation on the server.
- **No secrets in the code:** keys and passwords live only in the hosting settings.

### Analytics & privacy
- **Google Analytics 4,** loaded only after the visitor accepts the cookie bar.
- **Custom events:** `generate_lead`, `event_form_submit`, `whatsapp_click`, `phone_click`, `email_click`, `spec_sheet_download`, `brochure_download` and `language_change`.
- **Admin pages excluded** from tracking.

### Design & mobile
- **Calm, editorial design:** Fraunces and Manrope typefaces, the brand's greens, no clutter.
- **Built for phones first,** since most buyers and the client use the site on a phone:
  - large tap targets
  - 16 px form inputs, so iPhone doesn't zoom in
  - safe-area padding for the notch and home bar
  - sideways-scrolling strips with scroll snapping
  - arrow buttons for mouse users
- **Interactive 3D globe** showing shipping routes from Mumbai to every market.
- **Respects reduced-motion settings;** keyboard focus is always visible.
- **Images in WebP, AVIF and responsive sizes;** pages are statically generated, so they load fast.

---

## Architecture

```
src/
  app/
    (site)/                 English site (URLs have no prefix)
      products/[category]/[product]/   517 product pages (static)
      spec-sheets/[file]/   PDF spec sheet generator (pdf-lib)
      exports/[country]/    21 market pages
      blog/                 Buyer guides
      fmcg/, order/, account/   FMCG ordering, order review, buyer accounts
      admin/                Admin hub: event forms, orders, reviews, costing link
      f/[slug]/             Public exhibition forms
      api/forms/[slug]/     Form submission endpoint
    (intl)/[lang]/          Arabic, French, Spanish, German and Russian pages
  components/               Header, Footer, LanguageSwitcher, Globe, HelpSearch, Analytics …
  data/catalog/             Product data, categories, images, buying guides, names in 18 languages
  data/fmcg/                The FMCG range
  lib/forms/                Storage (Supabase), admin auth, Excel (exceljs), email (Resend)
  lib/shop/                 Buyer accounts, orders and reviews
```

**Services:**
- **Our own server (Node behind Caddy):** hosting. It publishes every change to `main` by itself.
- **Supabase (Postgres):** form responses, buyer accounts, orders and reviews.
- **Resend:** email, sending from a verified domain.
- **Web3Forms:** quote form.
- **Google Analytics 4** and **Search Console.**

It runs on any Node host.

## Running locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` for the exhibition form features. Without database and email keys, the forms run in local test mode: responses and Excel files are saved to `.data/`.

---

Designed and built by **Kushal Mittal** · 2026
