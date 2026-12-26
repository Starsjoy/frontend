/**
 * "Kechikish ogohlantirishi" muddati: admin 1/2/4/8/16 soatdan birini tanlaydi.
 * Matnlardagi {time} shu yerda mijoz tilidagi to'g'ri shaklga almashadi:
 *   uz "2 soatgacha", ru "до 1 часа" / "до 2 часов", en "up to 1 hour" / "up to 2 hours"
 */
export const DELAY_HOURS = [1, 2, 4, 8, 16];

/** Muddat kelmasa (eski backend) ko'rsatiladigan qiymat */
export const DELAY_HOURS_FALLBACK = 12;

const NB = "\u00a0"; // son va "soat" alohida qatorga tushmasin

export function delayTime(language, hours) {
  const h = Number(hours) || DELAY_HOURS_FALLBACK;
  if (language === "ru") return `до ${h}${NB}${h === 1 ? "часа" : "часов"}`;
  if (language === "en") return `up to ${h}${NB}${h === 1 ? "hour" : "hours"}`;
  return `${h}${NB}soatgacha`;
}
