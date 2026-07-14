// ─── Campus Connector — Local Auth & Content Library ─────────────────────────
import { STATIC_CONTENTS } from "./staticContents";

const USERS_KEY = "campusconnector_users";
const SESSION_KEY = "campusconnector_session";
const CONTENTS_KEY = "campusconnector_contents";

const DEMO_USERS = [
  { name: "Naveen",    email: "naveen@campusconnector.com",    password: "Naveen@123"   },
  { name: "Vikas",    email: "vikas@campusconnector.com",     password: "Vikas@123"    },
  { name: "Jeraldu",  email: "jeraldu@campusconnector.com",   password: "Jeraldu@123"  },
  { name: "Kamalesh", email: "kamalesh@campusconnector.com",  password: "Kamalesh@123" },
  { name: "Shaan",    email: "shaan@campusconnector.com",     password: "Shaan@1234"   },
  { name: "Shawn",    email: "shawn@campusconnector.com",     password: "Shawn@1234"   },
  { name: "Jeevan",   email: "jeevan@campusconnector.com",    password: "Jeevan@123"   },
  { name: "Abishek",  email: "abishek@campusconnector.com",   password: "Abishek@12"   },
  { name: "Pradeesh", email: "pradeesh@campusconnector.com",  password: "Pradeesh@1"   },
  { name: "Harish",   email: "harish@campusconnector.com",    password: "Harish@123"   },
  { name: "Riyas",    email: "riyas@campusconnector.com",     password: "Riyas@1234"   },
];

export function seedDemoAccounts() {
  const existing = localStorage.getItem(USERS_KEY);
  if (!existing || JSON.parse(existing).length === 0) {
    const users = DEMO_USERS.map((u, i) => ({
      id: i + 1,
      name: u.name,
      email: u.email,
      password: btoa(u.password),
      language: "English",
      purchasedContent: [],
      registeredAt: new Date().toISOString(),
    }));
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser({ name, email, password, language }) {
  const users = getUsers();
  const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return { success: false, error: "An account with this email already exists." };

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: btoa(password),
    language: language || "English",
    purchasedContent: [],
    registeredAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);

  const sessionUser = { ...newUser, password: undefined };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

export function loginUser({ email, password }) {
  const users = getUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      atob(u.password) === password
  );
  if (!user) return { success: false, error: "Invalid email or password." };

  const sessionUser = { ...user };
  delete sessionUser.password;
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

export function getSessionUser() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

// ─── Content Management ───────────────────────────────────────────────────────

export function getUploadedContents() {
  const raw = localStorage.getItem(CONTENTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function getAllContents() {
  const uploaded = getUploadedContents();
  // Filter out any that might be duplicates or corrupted
  return [...STATIC_CONTENTS, ...uploaded];
}

export function uploadContent(data) {
  const sessionUser = getSessionUser();
  if (!sessionUser) return { success: false, error: "Authentication required" };

  const uploads = getUploadedContents();
  const newContent = {
    id: Date.now(),
    ...data,
    uploaderId: sessionUser.id,
    uploaderName: sessionUser.name,
    uploaderEmail: sessionUser.email,
    contributor: sessionUser.name, // Added for Explore page search/display consistency
    uploadedAt: new Date().toISOString(),
    purchases: 0,
    rating: 0,
    status: "active",
  };

  uploads.push(newContent);
  localStorage.setItem(CONTENTS_KEY, JSON.stringify(uploads));
  return { success: true, content: newContent };
}

export function updateContent(id, data) {
  const uploads = getUploadedContents();
  const idx = uploads.findIndex((c) => c.id === id);
  if (idx === -1) return { success: false, error: "Content not found" };

  uploads[idx] = { ...uploads[idx], ...data };
  localStorage.setItem(CONTENTS_KEY, JSON.stringify(uploads));
  return { success: true, content: uploads[idx] };
}

export function deleteContent(id) {
  const uploads = getUploadedContents();
  const filtered = uploads.filter((c) => String(c.id) !== String(id));
  localStorage.setItem(CONTENTS_KEY, JSON.stringify(filtered));
  return { success: true };
}

// ─── Purchase Management ──────────────────────────────────────────────────────

export function purchaseContent(contentId) {
  const sessionUser = getSessionUser();
  if (!sessionUser) return false;

  const users = getUsers();
  const uIdx = users.findIndex((u) => String(u.id) === String(sessionUser.id));
  if (uIdx === -1) return false;

  const purchase = {
    contentId: String(contentId), // Keep as string for reliability
    purchaseDate: new Date().toISOString(),
    expiryDate: new Date(Date.now() + 64 * 24 * 60 * 60 * 1000).toISOString(),
  };

  // Add/Update to users array
  if (!users[uIdx].purchasedContent) users[uIdx].purchasedContent = [];
  const existingIdx = users[uIdx].purchasedContent.findIndex((p) => String(p.contentId) === String(contentId));
  
  if (existingIdx >= 0) {
    users[uIdx].purchasedContent[existingIdx] = purchase;
  } else {
    users[uIdx].purchasedContent.push(purchase);
  }
  saveUsers(users);

  // Sync back to session
  const updatedSession = { ...users[uIdx] };
  delete updatedSession.password;
  localStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession));

  // If the content is an upload, increment its purchase count
  const uploads = getUploadedContents();
  const contentIdx = uploads.findIndex(u => String(u.id) === String(contentId));
  if (contentIdx !== -1) {
    uploads[contentIdx].purchases = (uploads[contentIdx].purchases || 0) + 1;
    localStorage.setItem(CONTENTS_KEY, JSON.stringify(uploads));
  }

  return updatedSession;
}

export function getPurchaseStatus(contentId) {
  const user = getSessionUser();
  if (!user) return { purchased: false, expired: false };

  const purchase = (user.purchasedContent || []).find((p) => String(p.contentId) === String(contentId));
  if (!purchase) return { purchased: false, expired: false };

  const now = Date.now();
  const expiry = new Date(purchase.expiryDate).getTime();
  const expired = now > expiry;
  return { purchased: true, expired, purchase };
}

export function refreshSession() {
  const session = getSessionUser();
  if (!session) return null;
  const users = getUsers();
  const user = users.find((u) => u.id === session.id);
  if (!user) return null;
  const updated = { ...user };
  delete updated.password;
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  return updated;
}

export { DEMO_USERS };
