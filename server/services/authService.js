// src/services/authService.js
// Central place for all auth API calls

const BASE = "http://localhost:5000/api/auth";

// ── Store / retrieve token ──
export const saveToken  = (token) => localStorage.setItem("tourism_token", token);
export const getToken   = ()      => localStorage.getItem("tourism_token");
export const removeToken= ()      => localStorage.removeItem("tourism_token");

// ── Authenticated fetch helper ──
export const authFetch = (url, options = {}) => {
  const token = getToken();
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
};

// ── Register ──
export const register = async ({ name, email, password, role }) => {
  const res  = await fetch(`${BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  saveToken(data.token);
  return data.user;
};

// ── Login ──
export const login = async ({ email, password }) => {
  const res  = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  saveToken(data.token);
  return data.user;
};

// ── Verify token on page load ──
export const getMe = async () => {
  const token = getToken();
  if (!token) return null;
  try {
    const res  = await fetch(`${BASE}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) { removeToken(); return null; }
    const data = await res.json();
    return data.user;
  } catch {
    removeToken();
    return null;
  }
};

// ── Logout ──
export const logout = () => {
  removeToken();
};