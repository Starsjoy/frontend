import { useNavigate } from "react-router-dom";
import { useTranslation } from "../../context/LanguageContext";
import { TGSSticker } from "../../components/TGSSticker";
import { ChevronLeft } from "../../ui/Brand";
import giftSticker from "../../assets/5170250947678437525.tgs";
import "../../ui/ui.css";

/**
 * Gift sotuvi 31.12.2026 dan to'xtatilgan (egasi qarori).
 * Server ham yopiq: nginx snippets/gift-off.conf, /api/gift/order → 410.
 */
export default function GiftStopped() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="sjp-root sjs-root">
      <div className="sjs-page sjg-stop">
        <button type="button" className="sjs-back sjs-back--float" onClick={() => navigate("/")} aria-label={t("ui.back")}>
          <ChevronLeft size={20} />
        </button>
        <TGSSticker stickerPath={giftSticker} className="sjg-stop__art" autoplay={true} loop={false} />
        <h1>{t("giftStopped.title")}</h1>
        <p>{t("giftStopped.text")}</p>
        <button type="button" className="sjs-cta" onClick={() => navigate("/stars")}>
          {t("giftStopped.cta")}
        </button>
      </div>
    </div>
  );
}
