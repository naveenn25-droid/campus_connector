const mongoose = require("mongoose");

const SUPPORTED_LANGUAGES = [
  "en",
  "ta",
  "hi",
  "ml",
  "te",
  "kn",
  "fr",
  "de",
  "es",
  "ar",
];

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    preferredLanguage: { type: String, enum: SUPPORTED_LANGUAGES, default: "en" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);

module.exports = { User, SUPPORTED_LANGUAGES };

