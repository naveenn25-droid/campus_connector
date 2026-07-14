const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");

const { User, SUPPORTED_LANGUAGES } = require("../models/User");
const { signJwt, requireAuth } = require("../middleware/auth");
const { validatePasswordPolicy } = require("../lib/passwordPolicy");

const router = express.Router();

const RegisterSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(200),
  preferredLanguage: z.enum(SUPPORTED_LANGUAGES).optional(),
});

router.post("/register", async (req, res, next) => {
  try {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const { name, email, password, preferredLanguage } = parsed.data;
    const policyErrors = validatePasswordPolicy(password);
    if (policyErrors.length) return res.status(400).json({ error: policyErrors[0], details: policyErrors });

    const existing = await User.findOne({ email: email.toLowerCase() }).lean();
    if (existing) return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      preferredLanguage: preferredLanguage || "en",
    });

    const token = signJwt(user);
    res.json({
      token,
      user: { id: String(user._id), name: user.name, email: user.email, preferredLanguage: user.preferredLanguage },
    });
  } catch (err) {
    next(err);
  }
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/login", async (req, res, next) => {
  try {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const { email, password } = parsed.data;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = signJwt(user);
    res.json({
      token,
      user: { id: String(user._id), name: user.name, email: user.email, preferredLanguage: user.preferredLanguage },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/me", requireAuth, async (req, res) => {
  const user = req.user;
  res.json({ user: { id: String(user._id), name: user.name, email: user.email, preferredLanguage: user.preferredLanguage } });
});

module.exports = router;

