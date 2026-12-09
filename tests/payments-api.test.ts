import { beforeEach, describe, expect, it, vi } from "vitest";

const { createPaymentIntent } = vi.hoisted(() => ({
  createPaymentIntent: vi.fn(),
}));

vi.mock("stripe", () => ({
  default: class {
    paymentIntents = { create: createPaymentIntent };
  },
}));

const { POST } = await import("../api/payments");

const pay = (body: unknown) =>
  POST(
    new Request("http://localhost/api/payments", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  );

describe("POST /api/payments", () => {
  beforeEach(() => {
    vi.stubEnv("STRIPE_SECRET_KEY", "stripe-secret-key-for-tests");
    createPaymentIntent
      .mockReset()
      .mockResolvedValue({ client_secret: "pi_secret" });
  });

  it("charges the catalog price, ignoring any price the browser sends", async () => {
    const response = await pay({
      productIds: ["smartwatch", "enamel-mug"],
      amount: 1,
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      clientSecret: "pi_secret",
      amountInCents: 19900 + 1200,
    });
    expect(createPaymentIntent).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 21100, currency: "usd" }),
    );
  });

  it("ignores a quantity sent by the browser, so a basket can't hold minus ten of anything", async () => {
    const response = await pay({
      productIds: ["studio-headphones"],
      quantity: -10,
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ amountInCents: 9900 });
  });

  it("answers 400 for a product that isn't in the catalog", async () => {
    const response = await pay({ productIds: ["free-laptop"] });

    expect(response.status).toBe(400);
    expect(createPaymentIntent).not.toHaveBeenCalled();
  });

  it.each([{}, { productIds: "smartwatch" }, { productIds: [42] }])(
    "answers 400 for a malformed basket: %o",
    async (body) => {
      expect((await pay(body)).status).toBe(400);
    },
  );

  it("answers 500 when the server has no Stripe key", async () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "");

    expect((await pay({ productIds: ["smartwatch"] })).status).toBe(500);
  });
});
