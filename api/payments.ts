// Relative imports end in .js because Vercel runs this file as native ESM, which needs extensions.
import Stripe from "stripe";
import { CURRENCY } from "../src/constants/money.js";
import { InvalidOrderError, priceOrder } from "../src/lib/price-order.js";

const isProductIdList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

// Prices the basket from the catalog and opens a Stripe payment for that amount.
// The Stripe secret key only exists here, in the server's environment.
export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return Response.json(
      { error: "Payments aren't set up on this server." },
      { status: 500 },
    );
  }

  const body = await request.json().catch(() => null);
  const productIds = body?.productIds;

  if (!isProductIdList(productIds)) {
    return Response.json(
      { error: "Send the basket as a list of product IDs." },
      { status: 400 },
    );
  }

  try {
    const amountInCents = priceOrder(productIds);
    const paymentIntent = await new Stripe(secretKey).paymentIntents.create({
      amount: amountInCents,
      currency: CURRENCY,
      allowed_payment_method_types: ["card"],
      metadata: { productIds: productIds.join(",") },
    });

    return Response.json({
      clientSecret: paymentIntent.client_secret,
      amountInCents,
    });
  } catch (error) {
    if (error instanceof InvalidOrderError) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    throw error;
  }
}
