import { api } from "./api";

export function getToken() {
  return localStorage.getItem("cc_token");
}

export function setToken(token) {
  localStorage.setItem("cc_token", token);
}

export function clearToken() {
  localStorage.removeItem("cc_token");
}

export function setUser(user) {
  localStorage.setItem("cc_user", JSON.stringify(user));
}

export function getUser() {
  const raw = localStorage.getItem("cc_user");
  return raw ? JSON.parse(raw) : null;
}

export function clearUser() {
  localStorage.removeItem("cc_user");
}

export async function fetchMe() {
  const { data } = await api.get("/auth/me");
  return data.user;
}

