require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const { connectDb } = require("./lib/db");
const { seedIfNeeded } = require("./seed/seed");
const { errorMiddleware } = require("./middleware/error");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const contentRoutes = require("./routes/contents");
const purchases = require("./routes/purchases");

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;

async function main() {
  await connectDb(process.env.MONGODB_URI);

  if ((process.env.SEED_ON_START || "").toLowerCase() === "true") {
    await seedIfNeeded();
  }

  const app = express();

  const corsAllowList = (process.env.FRONTEND_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: corsAllowList,
      credentials: true,
    })
  );

  // Stripe webhook must receive the raw body (only when enabled).
  app.post("/api/purchases/stripe/webhook", express.raw({ type: "application/json" }), purchases.stripeWebhookHandler);

  app.use(express.json({ limit: "2mb" }));
  app.use(cookieParser());

  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.get("/health", (req, res) => res.json({ ok: true, name: "Campus Connector API" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/contents", contentRoutes);
  app.use("/api/purchases", purchases.router);

  app.use(errorMiddleware);

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

