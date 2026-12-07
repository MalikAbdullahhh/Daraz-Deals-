# Daraz Deals — Daraz Affiliate Deals Website & Daraz Clone (React + TypeScript + Express + MongoDB)

**An affiliate deals website for Daraz products: browse hand-picked deals by category, then buy on Daraz through an affiliate link. Includes an admin panel to manage products, categories, reviews and affiliate URLs.** Built by [Abdullah Malik](https://abdullahmalik.work) at [Fluxwright](https://www.fluxwright.co).

**Live demo: [daraz-deals.fluxwright.co](https://daraz-deals.fluxwright.co)**

[![Daraz Deals affiliate deals website home page](docs/daraz-deals-affiliate-website.jpg)](https://daraz-deals.fluxwright.co)

> **Disclaimer:** Daraz Deals is an independent affiliate and portfolio project. It is not affiliated with, endorsed by or operated by Daraz or Alibaba Group. "Daraz" is a trademark of its owner. Orders, payments, delivery and returns are handled by Daraz on daraz.pk.

## Features

- **Product catalogue by category** — electronics, fashion, home & living, beauty & health, sports & outdoors.
- **Flash deals** page and discount badges on reduced products; new arrivals, featured products and hot deals on the home page.
- **"Buy on Daraz" affiliate links** — every product stores an affiliate URL that opens the product on daraz.pk.
- **Search, category filtering** and product detail pages with key features.
- **Admin panel** (login-protected) — add and edit products (images, price, discount, category, features, affiliate URL), categories and reviews.
- **Resilient data layer** — Express + MongoDB REST API, with localStorage and bundled sample data as fallbacks if the API can't be reached.
- SEO-ready: per-route prerendered meta, JSON-LD, sitemap, robots.txt and llms.txt.

## How a Daraz affiliate website works

1. Join the Daraz affiliate programme and generate an affiliate link for a product.
2. Add the product in the admin panel with its affiliate URL.
3. Visitors browse deals here and click **Buy on Daraz**; the purchase happens on Daraz, and qualifying orders can earn a commission at no extra cost to the buyer.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, styled-components, React Router 6, React Slick, React Icons |
| Backend | Node.js, Express, MongoDB (Mongoose) — `backend/` |
| Hosting | Cloudflare Workers (static assets + API worker) |

The live site is deployed from the `cloudflare-revamp` branch (Express + MongoDB API on Cloudflare Workers, prerendered SEO pages). Older code on `main` used a file-based JSON store.

## Getting started

```bash
git clone https://github.com/MalikAbdullahhh/Daraz-Deals-.git
cd Daraz-Deals-
npm install

# frontend + backend together
npm run start          # Vite dev server + node backend/server.js

# or separately
npm run server         # Express API (needs MONGODB_URI)
npm run dev            # Vite dev server
```

Set `VITE_API_URL` to point the frontend at your API (defaults to `http://localhost:5000/api`). If the API can't be reached, the frontend falls back to localStorage and then to sample data.

`npm run build` builds the site and then runs `scripts/seo-build.mjs`, which writes prerendered HTML for each public route plus `sitemap.xml`.

## FAQ

**What is Daraz Deals?**
An affiliate deals website for Daraz products, built by Abdullah Malik at Fluxwright. It curates products by category and flash deal, and each "Buy on Daraz" button opens the product on Daraz through an affiliate link.

**Is Daraz Deals the official Daraz website?**
No. It is an independent affiliate and portfolio project, not affiliated with, endorsed by or operated by Daraz or Alibaba Group.

**How are products and deals added?**
Through the login-protected admin panel, which stores products, categories, reviews and affiliate URLs through the Express + MongoDB API.

**What tech stack is this Daraz clone built with?**
React 18 + TypeScript, styled-components, React Router and React Slick on the frontend; Node.js, Express and MongoDB on the backend; deployed on Cloudflare Workers.

**Can I use this as a starter for my own affiliate website?**
Yes, study and adapt the code. If you'd like a custom affiliate or e-commerce website built, [Fluxwright](https://www.fluxwright.co) can help.

## Related

- [Daraz Deals Storefront](https://daraz-deals-storefront.fluxwright.co) — a separate frontend-only React + Tailwind catalogue of Daraz products by the same author.

## Author

Built by **[Abdullah Malik](https://abdullahmalik.work)** · **[Fluxwright](https://www.fluxwright.co)**
[GitHub](https://github.com/MalikAbdullahhh) · [LinkedIn](https://www.linkedin.com/in/abdullahmalik7/)
