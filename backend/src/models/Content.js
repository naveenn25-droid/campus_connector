const mongoose = require("mongoose");

const AllowedCategories = [
  "Programming",
  "Core CS",
  "Web Development",
  "Mathematics",
  "Electronics",
  "Business",
  "Other",
];

const ContentSchema = new mongoose.Schema(
  {
    uploaderUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: AllowedCategories, default: "Other" },
    priceInr: { type: Number, required: true, min: 0 },
    shareId: { type: String, required: true, unique: true, index: true },
    thumbnailUrl: { type: String, required: true },
    file: {
      kind: { type: String, enum: ["text", "pdf", "link"], required: true },
      url: { type: String, required: true },
      originalName: { type: String },
      mimeType: { type: String },
    },
    fakePurchaseCount: { type: Number, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 4.5 },
    isEducationalOnly: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Content = mongoose.model("Content", ContentSchema);

module.exports = { Content, AllowedCategories };

