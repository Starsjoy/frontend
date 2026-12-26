import { DELAY_HOURS } from "../../utils/delayTime";
import "./DelayNoticeSwitch.css";

/**
 * Sozlamalar → "Kechikish ogohlantirishi": bitta bosishda muddat tanlanadi va yoqiladi.
 * @param {number} value 0 — o'chiq, aks holda soat (1/2/4/8/16)
 * @param {(hours: number) => void} onSelect
 */
export default function DelayNoticeSwitch({ value, loading, error, onSelect }) {
  const pick = (hours) => hours !== value && onSelect(hours);
  return (
    <>
      <h3 className="settings-section-title">⏳ Kechikish ogohlantirishi</h3>
      <p className="settings-section-desc">
        Buyurtmalar kechikayotgan bo‘lsa, qancha cho‘zilishini tanlang. Mijozlar shu muddatni
        ko‘radi. Yetkazish o‘zi to‘xtamaydi.
      </p>
      <div className="purchase-mode-settings">
        <div className="dn-pick" role="radiogroup" aria-label="Kechikish muddati">
          <button
            type="button"
            role="radio"
            aria-checked={!value}
            className={`dn-pick__btn ${!value ? "is-off" : ""}`}
            onClick={() => pick(0)}
            disabled={loading}
          >
            O‘chiq
          </button>
          {DELAY_HOURS.map((h) => (
            <button
              key={h}
              type="button"
              role="radio"
              aria-checked={value === h}
              className={`dn-pick__btn ${value === h ? "is-on" : ""}`}
              onClick={() => pick(h)}
              disabled={loading}
            >
              {h} soat
            </button>
          ))}
        </div>
        <p className="settings-hint">
          {value
            ? `Yoqilgan. Mijozlar ko‘radi: “Buyurtmalar ${value} soatgacha kechikishi mumkin”.`
            : "O‘chiq. Mijozlarga ogohlantirish ko‘rsatilmayapti."}
        </p>
        {error && <p className="dn-pick__err" role="alert">{error}</p>}
      </div>
    </>
  );
}
