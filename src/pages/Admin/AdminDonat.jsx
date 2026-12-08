/** @jsxImportSource ./adminJsx */
import { useCallback, useEffect, useMemo, useState } from "react";
import apiFetch from "../../utils/apiFetch";
import AdminCustomSelect from "../../components/AdminCustomSelect";

/**
 * Admin → 🎮 Donat (sayt orqali o'yin valyutasi: starsjoy.uz/donat).
 * Stars/Premium tablari bilan bir xil ko'rinish: qidiruv, holat filtri, ixcham karta, bosilsa tafsilot.
 * To'langan, lekin yetkazilmagan buyurtmada "📤 Yuborish" kartaning o'zida turadi.
 * Muddati o'tgan / to'lov kutilayotgan buyurtmada yuborish tafsilot ichida (admin pul kelganini o'zi tekshiradi).
 * Narx sozlamalari (USDT kursi, ustama) pastda, yopiq holda.
 */

const fmt = (n) => Number(n || 0).toLocaleString("ru-RU");
const when = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  const p = (x) => String(x).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

const GAME = { pubg: "PUBG", freefire: "Free Fire", mlbb: "MLBB", roblox: "Roblox", standoff2: "Standoff 2" };
const gameName = (slug) => GAME[slug] || (slug ? slug[0].toUpperCase() + slug.slice(1) : "Donat");

// To'langan, lekin mijozga yetmagan: shu holatlarda "Yuborish" chiqadi (backend ham shuni tekshiradi)
const needsSend = (it) => it.payment_status === "paid" && ["failed", "error", "processing"].includes(it.status);
// Muddati o'tgan / to'lov kutilayotgan: pul kelganini admin o'zi tekshirsa, qo'lda yuborish mumkin
const canManual = (it) => it.payment_status !== "paid" && ["expired", "pending"].includes(it.status);

function view(it) {
  if (it.status === "completed") return ["✅", "Yetkazildi", "#27ae60"];
  if (needsSend(it)) return it.status === "processing" ? ["🔄", "Yuborilyapti", "#3498db"] : ["⚠️", "Yetkazilmadi", "#c0392b"];
  if (it.status === "pending") return ["⏳", "To'lov kutilmoqda", "#f39c12"];
  if (it.status === "expired") return ["❌", "Muddati o'tdi", "#7f8c8d"];
  return ["•", it.status, "#95a5a6"];
}

const FILTERS = [
  { value: "all", label: "Hammasi", icon: "📋" },
  { value: "send", label: "Yetkazilmagan", icon: "⚠️" },
  { value: "completed", label: "Yetkazildi", icon: "✅" },
  { value: "pending", label: "To'lov kutilmoqda", icon: "⏳" },
  { value: "expired", label: "Muddati o'tdi", icon: "❌" },
];

export default function AdminDonat() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(null);
  const [sending, setSending] = useState(null);
  const [sent, setSent] = useState(null);
  const [err, setErr] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await apiFetch("/api/admin/donat/orders?limit=200");
      const d = await r.json();
      if (!d.success) throw new Error(d.error || "Xato");
      setItems(d.items || []);
      setErr("");
    } catch (e) {
      setErr(e.message);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
  }, [load]);

  const loadSettings = useCallback(async () => {
    try {
      const r = await apiFetch("/api/admin/donat/settings");
      const d = await r.json();
      if (d.success) {
        setSettings(d);
        setDraft({ enabled: d.enabled, rate: d.rate, markups: { ...d.markups } });
      }
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    if (showSettings && !settings) loadSettings();
  }, [showSettings, settings, loadSettings]);

  const send = async (it) => {
    const to = it.player_id ? `ID ${it.player_id}${it.player_name ? ` (${it.player_name})` : ""}` : it.contact || "havola";
    const manual = canManual(it);
    const ask = manual
      ? `⚠️ #${it.id} uchun to'lov tizimda tasdiqlanmagan (${it.status === "expired" ? "muddati o'tgan" : "to'lov kutilmoqda"}).\n\n` +
        `${fmt(it.summ)} so'm kartaga kelganini o'zingiz tekshirdingizmi?\n\n${gameName(it.game_slug)} · ${it.item_name} → ${to}\n\nYuborilsinmi?`
      : `#${it.id} yuborilsinmi?\n${gameName(it.game_slug)} · ${it.item_name} → ${to}`;
    if (!window.confirm(ask)) return;
    setSending(it.id);
    try {
      const r = await apiFetch(`/api/admin/donat/${it.id}/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(manual ? { confirm_unpaid: true } : {}),
      });
      const d = await r.json().catch(() => ({}));
      if (!d.success) alert(d.error || "Yuborilmadi");
      else {
        if (d.note) alert(d.note);
        setSent(it.id);
        setTimeout(() => setSent(null), 2500);
      }
    } finally {
      setSending(null);
      setTimeout(load, 1500);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const r = await apiFetch("/api/admin/donat/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled: Boolean(draft.enabled),
          rate: Number(draft.rate),
          markups: Object.fromEntries(Object.entries(draft.markups).map(([k, v]) => [k, Number(v)])),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!d.success) alert(d.error || "Saqlanmadi");
      await loadSettings();
    } finally {
      setSaving(false);
    }
  };

  const stats = useMemo(
    () => ({
      total: items.length,
      send: items.filter(needsSend).length,
      done: items.filter((x) => x.status === "completed").length,
      pending: items.filter((x) => x.status === "pending").length,
    }),
    [items]
  );

  const list = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/^[@#]/, "");
    return items.filter((it) => {
      if (filter === "send" && !needsSend(it)) return false;
      if (filter !== "all" && filter !== "send" && it.status !== filter) return false;
      if (!q) return true;
      return [it.id, it.player_id, it.player_name, it.contact, it.item_name, it.game_slug, it.summ, it.card_last4]
        .map((x) => String(x ?? "").toLowerCase())
        .some((x) => x.includes(q));
    });
  }, [items, filter, search]);

  return (
    <div>
      <div className="stats-text">
        <span>Jami: <b>{stats.total}</b></span>
        <span style={stats.send ? { color: "#ff6b6b" } : undefined}>Yetkazilmagan: <b>{stats.send}</b></span>
        <span>Yetkazildi: <b>{stats.done}</b></span>
        <span>To'lov kutilmoqda: <b>{stats.pending}</b></span>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 ID, o'yinchi, aloqa, summa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <AdminCustomSelect
          className="admin-custom-select--filter"
          value={filter}
          onChange={setFilter}
          options={FILTERS}
          ariaLabel="Holat filtri"
        />
      </div>

      {err && <div className="empty-state">⚠️ {err}</div>}

      <div className="orders-list">
        {!list.length ? (
          <div className="empty-state">📭 Buyurtma yo'q</div>
        ) : (
          list.map((it) => {
            const [icon, label, color] = view(it);
            const who = it.contact || (it.player_name ? `${it.player_name}` : it.player_id ? `ID ${it.player_id}` : "Sayt mijozi");
            const open = openId === it.id;
            const canSend = needsSend(it);
            return (
              <div key={it.id} className={`order-card${canSend && it.status !== "processing" ? " order-card--failed" : ""}`}>
                <div
                  className="order-header"
                  onClick={() => setOpenId(open ? null : it.id)}
                  style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}
                >
                  <div className="order-main" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span className="order-user" style={{ fontWeight: "bold" }}>{who}</span>
                    <div style={{ fontSize: "12px", color: "var(--tg-theme-hint-color, #999)" }}>
                      #{it.id} • {when(it.created_at)} • {fmt(it.summ)} so'm
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="order-stars">{gameName(it.game_slug)} · {it.item_name}</span>
                    <div className="order-status" style={{ backgroundColor: color }}>
                      {icon} {label}
                    </div>
                  </div>
                </div>

                {canSend && it.error && !open && (
                  <div style={{ fontSize: "12px", color: "#ff8a8a", padding: "0 12px 8px" }}>{it.error}</div>
                )}

                {canSend && (
                  <div className="order-actions" style={{ padding: "0 12px 12px" }}>
                    <button
                      type="button"
                      className={`action-btn send${sending === it.id ? " action-btn--sending" : ""}${sent === it.id ? " action-btn--success" : ""}`}
                      disabled={Boolean(sending) || sent === it.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        send(it);
                      }}
                    >
                      {sent === it.id ? "✓ Yuborildi!" : sending === it.id ? "Yuborilmoqda..." : "📤 Yuborish"}
                    </button>
                  </div>
                )}

                {open && (
                  <div className="order-details">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label">O'yin</span>
                        <span className="detail-value">{gameName(it.game_slug)} · {it.item_name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">O'yinchi</span>
                        <span className="detail-value">
                          {it.player_id ? `ID ${it.player_id}${it.server_id ? ` (${it.server_id})` : ""}${it.player_name ? ` · ${it.player_name}` : ""}` : "Havola (gift card)"}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Aloqa</span>
                        <span className="detail-value">{it.contact || "-"}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">To'lov</span>
                        <span className="detail-value">
                          {fmt(it.summ)} so'm{it.card_last4 ? ` · *${it.card_last4}` : ""}{it.payment_status === "paid" ? " · to'langan" : ""}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Sayt</span>
                        <span className="detail-value">{it.site || "-"}</span>
                      </div>
                      {it.provider_order_id && (
                        <div className="detail-item">
                          <span className="detail-label">StarsPaymee</span>
                          <span className="detail-value">#{it.provider_order_id} ({it.provider_status || "?"})</span>
                        </div>
                      )}
                      {it.error && (
                        <div className="detail-item">
                          <span className="detail-label">Xato</span>
                          <span className="detail-value" style={{ color: "#ff8a8a" }}>{it.error}</span>
                        </div>
                      )}
                      {canManual(it) && (
                        <div className="order-actions" style={{ gridColumn: "1 / -1" }}>
                          <button
                            type="button"
                            className={`action-btn send${sending === it.id ? " action-btn--sending" : ""}`}
                            disabled={Boolean(sending) || sent === it.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              send(it);
                            }}
                          >
                            {sent === it.id ? "✓ Yuborildi!" : sending === it.id ? "Yuborilmoqda..." : "📤 Yuborish (to'lovni o'zim tekshirdim)"}
                          </button>
                        </div>
                      )}
                      {it.delivered_at && (
                        <div className="detail-item">
                          <span className="detail-label">Yetkazildi</span>
                          <span className="detail-value">{when(it.delivered_at)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <button className="show-all-btn" style={{ marginTop: 16 }} onClick={() => setShowSettings(!showSettings)}>
        ⚙️ Sozlamalar {showSettings ? "▲" : "▼"}
      </button>
      {showSettings && settings && draft && (
        <div className="order-card" style={{ padding: 14, marginTop: 8, display: "flex", flexDirection: "column", gap: 10 }}>
          <div>StarsPaymee balansi: <b>{settings.balance_usdt ?? "—"}</b> USDT</div>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={Boolean(draft.enabled)} onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })} />
            Saytda donat sotuvi yoqilgan
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            1 USDT =
            <input className="search-input" style={{ width: 110, flex: "none" }} type="number" value={draft.rate}
              onChange={(e) => setDraft({ ...draft, rate: e.target.value })} />
            so'm
          </label>
          {settings.games.map((g) => (
            <label key={g.slug} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {g.title} ustama:
              <input className="search-input" style={{ width: 80, flex: "none" }} type="number" value={draft.markups[g.slug]}
                onChange={(e) => setDraft({ ...draft, markups: { ...draft.markups, [g.slug]: e.target.value } })} />
              %
            </label>
          ))}
          <div className="order-actions">
            <button className="action-btn send" disabled={saving} onClick={saveSettings}>Saqlash</button>
          </div>
        </div>
      )}
    </div>
  );
}
