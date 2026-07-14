const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { z } = require("zod");

const { requireAuth } = require("../middleware/auth");
const { Content, AllowedCategories } = require("../models/Content");
const { newShareId } = require("../lib/shareId");
const { Purchase } = require("../models/Purchase");
const { isAccessActive } = require("../lib/access");

const router = express.Router();

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}_${safe}`);
  },
});

const upload = multer({ storage });

router.get("/", async (req, res, next) => {
  try {
    const items = await Content.find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("uploaderUserId", "name email")
      .lean();

    res.json({
      items: items.map((c) => ({
        id: String(c._id),
        shareId: c.shareId,
        title: c.title,
        description: c.description,
        category: c.category,
        priceInr: c.priceInr,
        thumbnailUrl: c.thumbnailUrl,
        rating: c.rating,
        fakePurchaseCount: c.fakePurchaseCount,
        uploader: c.uploaderUserId ? { name: c.uploaderUserId.name, email: c.uploaderUserId.email } : null,
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.get("/share/:shareId", async (req, res, next) => {
  try {
    const c = await Content.findOne({ shareId: req.params.shareId })
      .populate("uploaderUserId", "name email")
      .lean();
    if (!c) return res.status(404).json({ error: "Not found" });

    res.json({
      content: {
        id: String(c._id),
        shareId: c.shareId,
        title: c.title,
        description: c.description,
        category: c.category,
        priceInr: c.priceInr,
        thumbnailUrl: c.thumbnailUrl,
        rating: c.rating,
        fakePurchaseCount: c.fakePurchaseCount,
        uploader: c.uploaderUserId ? { name: c.uploaderUserId.name, email: c.uploaderUserId.email } : null,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get("/share/:shareId/access", requireAuth, async (req, res, next) => {
  try {
    const c = await Content.findOne({ shareId: req.params.shareId }).lean();
    if (!c) return res.status(404).json({ error: "Not found" });

    const latest = await Purchase.findOne({ buyerUserId: req.user._id, contentId: c._id })
      .sort({ purchasedAt: -1 })
      .lean();

    if (!latest) return res.json({ status: "not_purchased" });
    if (!isAccessActive(latest.accessEndsAt)) {
      return res.json({ status: "expired", accessEndsAt: latest.accessEndsAt, purchasedAt: latest.purchasedAt });
    }

    return res.json({ status: "active", accessEndsAt: latest.accessEndsAt, purchasedAt: latest.purchasedAt });
  } catch (err) {
    next(err);
  }
});

router.get("/share/:shareId/full", requireAuth, async (req, res, next) => {
  try {
    const c = await Content.findOne({ shareId: req.params.shareId }).lean();
    if (!c) return res.status(404).json({ error: "Not found" });

    const latest = await Purchase.findOne({ buyerUserId: req.user._id, contentId: c._id })
      .sort({ purchasedAt: -1 })
      .lean();

    if (!latest) return res.status(402).json({ error: "Purchase required" });
    if (!isAccessActive(latest.accessEndsAt)) {
      return res.status(403).json({ error: "Access expired", accessEndsAt: latest.accessEndsAt });
    }

    return res.json({
      content: {
        shareId: c.shareId,
        title: c.title,
        file: c.file,
      },
      accessEndsAt: latest.accessEndsAt,
    });
  } catch (err) {
    next(err);
  }
});

const CreateSchema = z.object({
  title: z.string().min(3).max(140),
  description: z.string().min(10).max(2000),
  category: z.enum(AllowedCategories).default("Other"),
  priceInr: z.coerce.number().min(0),
  fileKind: z.enum(["text", "pdf", "link"]),
  fileLink: z.string().url().optional(),
});

router.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    const parsed = CreateSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input" });

    const { title, description, category, priceInr, fileKind, fileLink } = parsed.data;

    let file = null;
    if (fileKind === "link") {
      if (!fileLink) return res.status(400).json({ error: "fileLink is required for link content" });
      file = { kind: "link", url: fileLink };
    } else {
      if (!req.file) return res.status(400).json({ error: "File upload is required" });
      const publicUrl = `/uploads/${req.file.filename}`;
      file = {
        kind: fileKind,
        url: publicUrl,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
      };
    }

    const shareId = newShareId();
    const thumbnailUrl = `https://placehold.co/600x400/0B1B3B/FFA500?text=${encodeURIComponent(
      title.slice(0, 24)
    )}`;

    const created = await Content.create({
      uploaderUserId: req.user._id,
      title,
      description,
      category,
      priceInr,
      shareId,
      thumbnailUrl,
      file,
      rating: 4.6,
      fakePurchaseCount: 0,
      isEducationalOnly: true,
    });

    res.status(201).json({ content: { id: String(created._id), shareId: created.shareId } });
  } catch (err) {
    next(err);
  }
});

router.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const items = await Content.find({ uploaderUserId: req.user._id }).sort({ createdAt: -1 }).lean();

    const ids = items.map((x) => x._id);
    const purchaseAgg = await Purchase.aggregate([
      { $match: { contentId: { $in: ids } } },
      { $group: { _id: "$contentId", count: { $sum: 1 } } },
    ]);
    const countById = new Map(purchaseAgg.map((x) => [String(x._id), x.count]));

    res.json({
      items: items.map((c) => ({
        id: String(c._id),
        shareId: c.shareId,
        title: c.title,
        category: c.category,
        priceInr: c.priceInr,
        thumbnailUrl: c.thumbnailUrl,
        purchases: countById.get(String(c._id)) || 0,
      })),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

