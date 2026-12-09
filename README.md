# Orderly

[![CI](https://github.com/BogdanStanescu/orderly/actions/workflows/ci.yml/badge.svg)](https://github.com/BogdanStanescu/orderly/actions/workflows/ci.yml)

Orderly is a small online store: browse products, fill a basket, sign in and pay by card through Stripe, then see every order you've placed. I built the first version in January 2021, an Amazon-style store on React, Express, Firebase and Stripe. In 2026 I rebuilt it on Vite, React 19 and TypeScript, and added server-side pricing, tests and CI.

**Live demo:** [https://orderly-five.vercel.app](https://orderly-five.vercel.app). Payments run in Stripe test mode: pay with the card `4242 4242 4242 4242`, any future expiry date and any CVC. Nothing is charged or shipped.

![The Orderly storefront: a product grid with headphones, a smartwatch, sneakers and a film camera](docs/storefront.jpg)

## Features

- **Catalog and search.** Eight products with photos, prices and ratings. The search box in the header filters them by name and description.
- **Basket.** One line per product, with buttons to change the quantity and a total for each line. The subtotal comes from the same pricing function the server uses.
- **Accounts.** Email and password sign-in with Firebase Authentication. Checkout and order history ask you to sign in first, then bring you back.
- **Card payments.** Stripe's card field on the checkout page. A Vercel function prices the basket and opens the payment.
- **Order history.** Each paid order is saved to Firestore under your account, with its items, total and date, newest first.

## How it works

```mermaid
flowchart LR
    shopper([Shopper]) --> app[React app<br/>Vite]
    app -->|sign in| auth[Firebase Auth]
    app -->|product IDs| api["/api/payments<br/>Vercel function"]
    api -->|price from catalog,<br/>create PaymentIntent| stripe[Stripe]
    api -->|client secret| app
    app -->|confirm card payment| stripe
    app -->|save paid order| db[(Firestore<br/>users/uid/orders)]
```

The catalog lives in `src/data/products.ts`. `src/lib/price-order.ts` turns a list of product IDs into a total in cents. The basket page calls it to show the subtotal, and `api/payments.ts` calls it again on the server to decide what Stripe charges.

### Stack

| Area | Library |
| --- | --- |
| App | React 19, TypeScript, Vite, React Router |
| Styling | Tailwind CSS 4, lucide-react icons |
| Accounts and orders | Firebase Authentication, Cloud Firestore |
| Payments | Stripe PaymentIntents, Stripe.js card element |
| Server | One Vercel function (`api/payments.ts`) |
| Tests | Vitest, Testing Library |

## Key decisions

- **The server sets the price.** The browser sends product IDs and the server prices them from the catalog, so editing the request can't change what Stripe charges. The 2021 version sent the total in the query string.
- **The Stripe secret key stays on the server.** It's read from `STRIPE_SECRET_KEY` in the Vercel function and never reaches the browser or the repository.
- **Free tiers only.** Payments moved from a Firebase Cloud Function, which needs a paid plan, to a Vercel function. Firebase only handles sign-in and orders, which fit its free plan.
- **Fast first load.** Checkout, orders and sign-in load on demand, so the product grid doesn't download Stripe or Firestore. Product photos come in three sizes, and the browser picks the smallest that fits the screen.
- **Orders belong to their shopper.** Firestore rules let a signed-in user read and write only their own orders.

## Getting started

### Prerequisites

- Node.js 22 or newer
- A Firebase project with Email/Password sign-in and Firestore enabled
- A Stripe account in test mode

### Environment variables

Copy `.env.example` to `.env` and fill it in:

| Variable | Where it's used | Where to find it |
| --- | --- | --- |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Browser | Firebase console, Project settings, Your apps |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Browser | Stripe dashboard, Developers, API keys |
| `STRIPE_SECRET_KEY` | Vercel function only | Stripe dashboard, Developers, API keys |

### Install and run

```bash
npm install
npx vercel dev
```

`vercel dev` serves the app and the `/api/payments` function together. `npm run dev` runs only the app, so checkout won't work there.

Deploy the Firestore rules once:

```bash
npx firebase-tools deploy --only firestore:rules
```

## Tests and CI

```bash
npm test
```

31 Vitest tests cover the pricing function, the basket reducer and its quantities, price and image formatting, the payments endpoint with Stripe mocked, the unsaved-order notice, the demo banner, the basket page, and the product card and search. GitHub Actions runs lint, the type check, the tests and a production build on every push and pull request.

## Credits

Product photos are CC0 images from Unsplash, taken from Wikimedia Commons and served from `public/products` as WebP in three square sizes. Each entry in `src/data/products.ts` links to its source page and names the photographer.

## License

MIT
