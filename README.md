# Anjanneya storefront

Handmade jewellery storefront built with Next.js (App Router), React, TypeScript, Tailwind CSS, Zustand and Framer Motion. Contact, newsletter and reviews are demos and say so on screen. Checkout is a demo until UPI orders are set up. Accounts use Firebase Authentication once keys are set, and a demo page until then.

## Run

```bash
npm install
npm run dev
```

`npm run build` then `npm start` serves the production build. With it running, `npm run audit` crawls every page and checks titles, descriptions, canonicals, headings, alt text, JSON-LD, links, images, sitemap, redirects and 404s (pass another base URL as an argument if needed).

## Where things live

| Path | What it holds |
| --- | --- |
| `data/site.ts` | Brand name, contact details, social links, shipping rate and free-shipping threshold, return window |
| `data/products.ts` | The catalogue |
| `data/categories.ts`, `articles.ts`, `faqs.ts`, `policies.ts`, `reviews.ts` | Page content |
| `lib/catalog.ts` | Every product read goes through here; swap these functions for API calls |
| `lib/seo.ts`, `lib/schema.ts` | Metadata helper and JSON-LD builders |
| `context/` | Cart, wishlist, recently viewed and UI stores (LocalStorage) |
| `public/images/products/<slug>-1..3.webp` | Product photographs; replace a file to replace the photo |

## Customer login (Firebase)

1. At https://console.firebase.google.com create a project. Google Analytics is not needed.
2. Build > Authentication > Get started. Enable **Email/Password** and **Google**.
3. Project settings > Your apps > Web (`</>`). Register an app and copy the config values.
4. Copy `.env.example` to `.env.local`, fill in the four values and restart the site. On your host, add the same variables and rebuild.
5. Authentication > Settings > Authorized domains: add your live domain.
6. Authentication > Settings > Password policy: require at least 8 characters, to match the sign-up form. Keep email enumeration protection on.

The four web values are public by design. Never put a service account key in this project.

## Contact form

Messages are emailed to `contact.email` in `data/site.ts`. The form switches on once `GMAIL_USER` and `GMAIL_APP_PASSWORD` are set in `.env.local` and on your host (then rebuild). Until then it points people to WhatsApp and email.

## UPI QR checkout

Off until `NEXT_PUBLIC_UPI_ID` is set. Customers pay by QR and enter their UPI reference (UTR). The site cannot see payments: check each one in your bank or UPI app, then mark it as paid at `/admin/orders`.

1. Fill in the UPI, owner and Gmail lines in `.env.local`. The Gmail account needs 2-Step Verification and an app password from https://myaccount.google.com/apppasswords.
2. `npm run orders:rules` creates `ORDER_SECRET` and writes `.firebase/firestore.rules`.
3. Create a Firestore database (its location is permanent) and publish those rules to it.
4. Restart the site and place a small test order. On your host, add every variable from `.env.local`.

Rerun step 2 and publish the rules again if `OWNER_EMAIL` or `ORDER_SECRET` changes. Stock in `data/products.ts` does not go down by itself: lower it after each sale and rebuild. The host must run Next.js server routes and allow SMTP for Gmail.

## Hosting (Netlify)

`netlify.toml` holds the build settings. Add every variable from `.env.local` in Netlify, plus `NEXT_PUBLIC_SITE_URL`. `HIDE_FROM_SEARCH=true` keeps the site out of Google while products are samples: delete it at launch. Add the live address to Firebase's authorized domains. Redeploy after changing any variable.

## Analytics

Set `NEXT_PUBLIC_GA_ID` on the host and redeploy. Visitors are then asked first, and Google Analytics loads only if they accept. `lib/analytics.ts` sends `view_item`, `add_to_cart`, `begin_checkout` and `purchase`. A `purchase` means an order was placed, before its payment is checked. Never pass customer details to `track`.

## Before launch

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain at build time. Canonicals, the sitemap and structured data use it. Without it they fall back to the Vercel production URL, then localhost.
2. Confirm the opening hours in `data/site.ts`, and add Facebook or Pinterest links there if you have them (empty ones stay hidden).
3. Replace demo products, prices and stock. They are published in Product structured data.
4. Replace product images with photographs of the real pieces. The current ones are computer renders.
5. Add real reviews to `customerReviews` in `data/reviews.ts` (the samples then disappear), and have the draft policies reviewed.
6. Set up Firebase login as above, then the UPI QR checkout.
