<div align="center">

<img src="public/favicon.svg" alt="" width="64" height="64">

# Orderly

A small online store with a basket, accounts and Stripe card payments.

[![CI](https://github.com/BogdanStanescu/orderly/actions/workflows/ci.yml/badge.svg)](https://github.com/BogdanStanescu/orderly/actions/workflows/ci.yml)

[Live demo](https://orderly-five.vercel.app) · [Features](#features) · [How it works](#how-it-works) · [Getting started](#getting-started)

Case study: [bogdanstanescu.com/projects/orderly](https://bogdanstanescu.com/projects/orderly) · Crafted with ❤️ by [Bogdan Stanescu](https://bogdanstanescu.com)

</div>

Orderly is a small online store. Browse products, fill a basket, sign in and pay by card through Stripe, then see every order you've placed.

> [!TIP]
> Try it at [orderly-five.vercel.app](https://orderly-five.vercel.app). Payments run in Stripe test mode, so nothing is charged or shipped. Pay with the card `4242 4242 4242 4242`, any future expiry date and any CVC.

I built the first version in January 2021 with React, Express, Firebase and Stripe. In 2026 I rebuilt it in TypeScript on Vite and React 19, moved pricing to the server, and added 31 tests and CI.

![The Orderly storefront: a product grid with headphones, a smartwatch, sneakers and a film camera](docs/storefront.jpg)

## Features

- **Catalog and search.** The search box in the header filters eight products by name and description. Each one has a photo, a price and a rating.
- **Basket.** Each product gets one line with its quantity, buttons to change it and a line total. The subtotal comes from the same pricing function the server charges with.
- **Accounts.** Sign in with email and password through Firebase Authentication. Checkout and order history ask you to sign in first, then bring you back.
- **Card payments.** Pay on the checkout page with Stripe's card field. A Vercel function prices the basket and opens the payment.
- **Order history.** Every paid order is saved to Firestore under your account with its items, total and date, and listed newest first.

![The basket: two studio headphones, a film camera and a canvas backpack, each with quantity buttons and a line total, next to a $332.00 subtotal and a button to go to checkout](docs/basket.png)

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

The catalog lives in `src/data/products.ts`. `src/lib/price-order.ts` turns a list of product IDs into a total in cents. The basket page calls it for the subtotal, and `api/payments.ts` calls it again on the server to set what Stripe charges.

### Stack

| Area                | Library                                       |
| ------------------- | --------------------------------------------- |
| App                 | React 19, TypeScript, Vite, React Router      |
| Styling             | Tailwind CSS 4, lucide-react icons            |
| Accounts and orders | Firebase Authentication, Cloud Firestore      |
| Payments            | Stripe PaymentIntents, Stripe.js card element |
| Server              | One Vercel function (`api/payments.ts`)       |
| Tests               | Vitest, Testing Library                       |

## Key decisions

- **Shoppers can't change what they're charged.** The browser sends only product IDs, and the server prices them from the catalog. The 2021 version took the total from the query string.
- **The Stripe secret key never reaches the browser.** The Vercel function reads it from `STRIPE_SECRET_KEY`, and it stays out of the repository.
- **It runs on free tiers.** Payments moved from a Firebase Cloud Function, which needs a paid plan, to a Vercel function. Firebase only handles sign-in and orders, which fit its free plan.
- **The product grid loads fast.** Checkout, orders and sign-in load on demand, so the grid doesn't download Stripe or Firestore. Each photo comes in three sizes, and the browser picks the smallest that fits the screen.
- **Each shopper sees only their own orders.** Firestore rules let a signed-in user read and write only the orders under their own account.

## Getting started

### Prerequisites

- Node.js 22 or newer
- A Firebase project with Email/Password sign-in and Firestore enabled
- A Stripe account in test mode

### Environment variables

Copy `.env.example` to `.env` and fill it in:

| Variable                                                                                                 | Where it's used      | Where to find it                              |
| -------------------------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------- |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` | Browser              | Firebase console, Project settings, Your apps |
| `VITE_STRIPE_PUBLISHABLE_KEY`                                                                            | Browser              | Stripe dashboard, Developers, API keys        |
| `STRIPE_SECRET_KEY`                                                                                      | Vercel function only | Stripe dashboard, Developers, API keys        |

### Install and run

```bash
npm install
npx vercel dev
```

`vercel dev` serves the app and the `/api/payments` function together.

> [!NOTE]
> `npm run dev` runs only the app, so checkout won't work there.

Deploy the Firestore rules once:

```bash
npx firebase-tools deploy --only firestore:rules
```

## Tests and CI

```bash
npm test
```

31 Vitest tests cover the pricing function, the basket reducer and its quantities, price and image formatting, the payments endpoint with Stripe mocked, the unsaved-order notice, the demo banner, the basket page, and the product card and search. GitHub Actions runs lint, the type check, the tests and a production build on every push to `main` and every pull request.

## Credits

Product photos are CC0 images from Unsplash, taken from Wikimedia Commons and served from `public/products` as WebP in three square sizes. Each entry in `src/data/products.ts` links to its source page and names the photographer.
