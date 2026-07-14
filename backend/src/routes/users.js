const express = require("express");
const { z } = require("zod");
const { requireAuth } = require("../middleware/auth");
const { User, SUPPORTED_LANGUAGES } = require("../models/User");

const router = express.Router();

router.get("/me", requireAuth, async (req, res) => {
  const user = req.user;
  res.json({ user: { id: String(user._id), name: user.name, email: user.email, preferredLanguage: user.preferredLanguage } });
});

const UpdateProfileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  preferredLanguage: z.enum(SUPPORTED_LANGUAGES).optional(),
});

router.patch("/me", requireAuth, async (req, res, next) => {
  try {
    const parsed = UpdateProfileSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const updates = {};
    if (parsed.data.name) updates.name = parsed.data.name;
    if (parsed.data.preferredLanguage) updates.preferredLanguage = parsed.data.preferredLanguage;

    const updated = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true }).lean();
    res.json({
      user: {
        id: String(updated._id),
        name: updated.name,
        email: updated.email,
        preferredLanguage: updated.preferredLanguage,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

