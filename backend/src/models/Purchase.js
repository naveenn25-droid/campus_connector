const mongoose = require("mongoose");

const PurchaseSchema = new mongoose.Schema(
  {
    buyerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    contentId: { type: mongoose.Schema.Types.ObjectId, ref: "Content", required: true, index: true },
    purchasedAt: { type: Date, required: true, default: () => new Date() },
    accessEndsAt: { type: Date, required: true },
    amountInr: { type: Number, required: true, min: 0 },
    provider: { type: String, enum: ["mock", "stripe"], required: true },
    providerRef: { type: String },
  },
  { timestamps: true }
);

PurchaseSchema.index({ buyerUserId: 1, contentId: 1, purchasedAt: -1 });

const Purchase = mongoose.model("Purchase", PurchaseSchema);

module.exports = { Purchase };

