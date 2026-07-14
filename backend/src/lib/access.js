const ACCESS_DAYS = 64;

function computeAccessEndsAt(purchasedAt) {
  const d = new Date(purchasedAt);
  d.setDate(d.getDate() + ACCESS_DAYS);
  return d;
}

function isAccessActive(accessEndsAt, now = new Date()) {
  return new Date(accessEndsAt).getTime() > now.getTime();
}

module.exports = { ACCESS_DAYS, computeAccessEndsAt, isAccessActive };

