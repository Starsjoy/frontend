/**
 * Donat: Telegram orqali kirish (brauzer). Backend: modules/donat/tgAuth.js
 *
 *  1) POST /api/donat/auth/start → { rid, secret, url: t.me/<bot>?start=dl_<rid> }
 *  2) Mijoz botda Start → «Tasdiqlash» bosadi
 *  3) Shu oyna POST /api/donat/auth/poll { rid, secret } bilan tokenni oladi
 *
 * Token localStorage'da va buyurtma so'rovlariga "Authorization: Bearer" bilan qo'shiladi.
 * Telegram Mini App ichida kirish kerak emas: backend initData orqali taniydi.
 */
import apiFetch from "../../utils/apiFetch";

const AUTH = "sjDonatAuth";
const PENDING = "sjDonatLogin";
const PENDING_MS = 10 * 60 * 1000;

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch {
    /* localStorage yopiq */
  }
}

export function getAuth() {
  const a = read(AUTH);
  return a?.token ? a : null;
}
export const saveAuth = (a) => write(AUTH, a);
export const authHeaders = (a) => (a?.token ? { Authorization: `Bearer ${a.token}` } : {});

/** Tasdiq kutilayotgan kirish va forma: telefonda sahifa qayta yuklansa ham xarid davom etadi */
export function readPending() {
  const p = read(PENDING);
  if (p?.rid && p?.secret && Date.now() - Number(p.at || 0) < PENDING_MS) return p;
  if (p) write(PENDING, null);
  return null;
}
export const savePending = (p) => write(PENDING, p ? { ...p, at: Date.now() } : null);

async function post(url, body) {
  const r = await apiFetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.success === false) throw new Error(d.error || `HTTP ${r.status}`);
  return d;
}

export const startLogin = (lang) => post("/api/donat/auth/start", { lang, return_url: window.location.origin });

/** { state: "ok", token, user } | { state: "pending" } | { state: "expired" } */
export const pollLogin = (rid, secret) => post("/api/donat/auth/poll", { rid, secret });

export async function loadMyOrders(auth) {
  const r = await apiFetch("/api/donat/my-orders", { headers: authHeaders(auth), cache: "no-store" });
  if (r.status === 401) return { needLogin: true };
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.success) throw new Error("ORDERS");
  return { orders: d.orders || [] };
}

export const logout = (auth) =>
  apiFetch("/api/donat/auth/logout", { method: "POST", headers: authHeaders(auth) }).catch(() => {});
