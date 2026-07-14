const express = require("express");
const Stripe = require("stripe");
const { z } = require("zod");

const { requireAuth } = require("../middleware/auth");
const { Content } = require("../models/Content");
const { Purchase } = require("../models/Purchase");
const { computeAccessEndsAt, isAccessActive } = require("../lib/access");

const router = express.Router();

function getProvider() {
  return (process.env.PAYMENT_PROVIDER || "mock").toLowerCase();
}

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is required for stripe provider");
  return new Stripe(key);
}

async function stripeWebhookHandler(req, res) {
  const provider = getProvider();
  if (provider !== "stripe") return res.status(400).send("Stripe not enabled");

  const stripe = getStripe();
  const sig = req.headers["stripe-signature"];
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return res.status(500).send("Missing STRIPE_WEBHOOK_SECRET");

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, secret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const buyerUserId = session.metadata?.buyerUserId;
    const contentId = session.metadata?.contentId;
    const amountInr = session.amount_total ? session.amount_total / 100 : null;

    if (buyerUserId && contentId && typeof amountInr === "number") {
      const purchasedAt = new Date();
      const accessEndsAt = computeAccessEndsAt(purchasedAt);
      await Purchase.create({
        buyerUserId,
        contentId,
        purchasedAt,
        accessEndsAt,
        amountInr,
        provider: "stripe",
        providerRef: session.id,
      });
    }
  }

  return res.json({ received: true });
}

router.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const purchases = await Purchase.find({ buyerUserId: req.user._id })
      .sort({ purchasedAt: -1 })
      .populate("contentId")
      .lean();

    const items = purchases
      .filter((p) => p.contentId)
      .map((p) => ({
        id: String(p._id),
        purchasedAt: p.purchasedAt,
        accessEndsAt: p.accessEndsAt,
        status: isAccessActive(p.accessEndsAt) ? "active" : "expired",
        amountInr: p.amountInr,
        content: {
          id: String(p.contentId._id),
          shareId: p.contentId.shareId,
          title: p.contentId.title,
          thumbnailUrl: p.contentId.thumbnailUrl,
          category: p.contentId.category,
        },
      }));

    res.json({ items });
  } catch (err) {
    next(err);
  }
});

const StartSchema = z.object({
  shareId: z.string().min(3),
});

router.post("/start", requireAuth, async (req, res, next) => {
  try {
    const parsed = StartSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const content = await Content.findOne({ shareId: parsed.data.shareId }).lean();
    if (!content) return res.status(404).json({ error: "Not found" });

    const provider = getProvider();

    if (provider === "stripe") {
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: "inr",
              unit_amount: Math.round(Number(content.priceInr) * 100),
              product_data: {
                name: content.title,
                description: content.description.slice(0, 240),
              },
            },
          },
        ],
        metadata: {
          buyerUserId: String(req.user._id),
          contentId: String(content._id),
          shareId: content.shareId,
        },
        success_url: process.env.STRIPE_SUCCESS_URL || "http://localhost:5173/purchase/success?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: process.env.STRIPE_CANCEL_URL || "http://localhost:5173/purchase/cancel",
      });

      return res.json({ provider: "stripe", checkoutUrl: session.url });
    }

    // mock provider: create purchase immediately
    const purchasedAt = new Date();
    const accessEndsAt = computeAccessEndsAt(purchasedAt);
    const created = await Purchase.create({
      buyerUserId: req.user._id,
      contentId: content._id,
      purchasedAt,
      accessEndsAt,
      amountInr: content.priceInr,
      provider: "mock",
      providerRef: `mock_${Date.now()}`,
    });

    res.json({ provider: "mock", purchaseId: String(created._id), accessEndsAt });
  } catch (err) {
    next(err);
  }
});

module.exports = { router, stripeWebhookHandler };

