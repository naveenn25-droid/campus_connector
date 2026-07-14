const path = require("path");
const fs = require("fs");
const bcrypt = require("bcryptjs");

const { User } = require("../models/User");
const { Content } = require("../models/Content");
const { Purchase } = require("../models/Purchase");
const { seeded } = require("./seedData");
const { newShareId } = require("../lib/shareId");

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

function ensureUploadsSeedDir() {
  const dir = path.join(process.cwd(), "uploads", "seed");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function writeSeedTextFile(dir, subject, title) {
  const fileName = `${subject}_${Date.now()}_${title.slice(0, 18).replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
  const full = path.join(dir, fileName);
  const body = [
    "Campus Connector — Sample Notes",
    "",
    `Title: ${title}`,
    "",
    "This is a seeded sample content body created during first initialization.",
    "It exists so the platform never looks empty.",
    "",
    "Topics snapshot:",
    "- Key concepts",
    "- Quick examples",
    "- Practice questions",
  ].join("\n");
  fs.writeFileSync(full, body, "utf8");
  return `/uploads/seed/${fileName}`;
}

async function seedIfNeeded() {
  const already = await Content.countDocuments({});
  if (already > 0) return { seeded: false };

  const password = process.env.SEED_DEFAULT_PASSWORD || "Campus@123";
  const passwordHash = await bcrypt.hash(password, 12);

  // Create unique users for each contributor email
  const byEmail = new Map();
  for (const item of seeded) {
    byEmail.set(item.contributorEmail.toLowerCase(), item.contributorName);
  }

  const users = [];
  for (const [email, name] of byEmail.entries()) {
    const user = await User.create({
      name,
      email,
      passwordHash,
      preferredLanguage: "en",
    });
    users.push(user);
  }

  const userByEmail = new Map(users.map((u) => [u.email, u]));
  const seedDir = ensureUploadsSeedDir();

  for (const item of seeded) {
    const uploader = userByEmail.get(item.contributorEmail.toLowerCase());
    const shareId = newShareId();
    const rating = randFloat(4.0, 4.9);
    const fakePurchaseCount = randInt(10, 80);

    const thumbText = `${item.subject}`;
    const thumbnailUrl = `https://placehold.co/600x400/0B1B3B/FFA500?text=${encodeURIComponent(thumbText)}`;
    const fileUrl = writeSeedTextFile(seedDir, item.subject, item.title);

    const content = await Content.create({
      uploaderUserId: uploader._id,
      title: item.title,
      description: item.description,
      category: item.category,
      priceInr: item.priceInr,
      shareId,
      thumbnailUrl,
      file: { kind: "text", url: fileUrl, originalName: `${item.subject}.txt`, mimeType: "text/plain" },
      fakePurchaseCount,
      rating,
      isEducationalOnly: true,
    });

    // Optional: create fake purchases as noise so uploader dashboards look active.
    // We don't create fake buyer users; instead we only store the visible fakePurchaseCount on Content.
    // Purchases collection remains real-user activity only.
    void content;
  }

  // ensure no leftover purchases (fresh db)
  await Purchase.deleteMany({});

  return { seeded: true, users: users.length, contents: seeded.length };
}

module.exports = { seedIfNeeded };

