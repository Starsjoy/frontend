import { useEffect, useState } from "react";
import apiFetch from "../utils/apiFetch";
import { DELAY_HOURS_FALLBACK } from "../utils/delayTime";

/**
 * Admin panel → Sozlamalar → "Kechikish ogohlantirishi" switchi.
 * Yoqilganda mijozga "buyurtma N soatgacha kechikishi mumkin" ko'rsatiladi.
 * Hook soatni qaytaradi (1/2/4/8/16), o'chiq bo'lsa 0.
 *
 * Qiymat har yuklanishda /api/app-config dan keladi (build'ga yopishtirilmaydi),
 * shuning uchun admin switchi darhol ishlaydi. Bir nechta komponent bir vaqtda
 * so'ramasin — 30 soniyalik umumiy kesh.
 *
 * Lokal dev: `?delay=4` (soat) URL parametri switch'siz ko'rinishni sinash uchun
 * (faqat `npm run dev` da — production build'da bu kod yo'q).
 */

const TTL_MS = 30_000;
let cache = null;
let cacheAt = 0;
let inflight = null;

function devOverride() {
  if (!import.meta.env.DEV) return null;
  try {
    const q = new URLSearchParams(window.location.search).get("delay");
    if (Number(q) > 0) sessionStorage.setItem("dev_delay_notice", q);
    if (q === "0") sessionStorage.removeItem("dev_delay_notice");
    return Number(sessionStorage.getItem("dev_delay_notice")) || null;
  } catch {
    return null;
  }
}

function load() {
  if (cache !== null && Date.now() - cacheAt < TTL_MS) return Promise.resolve(cache);
  if (!inflight) {
    inflight = apiFetch("/api/app-config")
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        cache = cfg?.delay_notice ? Number(cfg.delay_notice_hours) || DELAY_HOURS_FALLBACK : 0;
        cacheAt = Date.now();
        return cache;
      })
      .catch(() => cache ?? 0)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function useDelayNotice() {
  const forced = devOverride();
  const [hours, setHours] = useState(() => forced ?? cache ?? 0);

  useEffect(() => {
    if (forced) return undefined;
    let alive = true;
    load().then((v) => {
      if (alive) setHours(v);
    });
    return () => {
      alive = false;
    };
  }, [forced]);

  return forced ?? hours;
}

export default useDelayNotice;
