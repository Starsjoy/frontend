// Donat sahifasi matnlari (uz / ru / en) va paket nomlarini chiroyli ko'rsatish.
// Mantiq landing'dagi src/scripts/donat/core.ts bilan bir xil.

export const SUPPORT_URL = "https://t.me/StarsjoySupport";
// O'yin rasmlari ilovaning o'zida (Vite build): xesh nomli fayl, nginx 1 yil keshlaydi,
// boshqa domenga so'rov yo'q. Kichiklari (4 KB gacha) to'g'ridan-to'g'ri JS ichiga joylanadi.
const GAME_FILES = import.meta.glob("../../assets/donat/*.webp", { eager: true, import: "default" });
const CUR_FILES = import.meta.glob("../../assets/donat/cur/*.{webp,svg}", { eager: true, import: "default" });
const bySlug = (files) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(/\.(webp|svg)$/, ""), url]));
const GAME_IMG = bySlug(GAME_FILES);
const CUR_IMG = bySlug(CUR_FILES);

export const gameImgUrl = (slug) => GAME_IMG[slug] || "";
export const curImgUrl = (slug) => CUR_IMG[slug] || "";

// Sahifa ochilishi bilan hamma rasmni oldindan yuklab qo'yamiz: o'yin tanlanganda kutish bo'lmaydi
export function preloadDonatImages() {
  try {
    [...Object.values(GAME_IMG), ...Object.values(CUR_IMG)].forEach((u) => {
      if (u.startsWith("data:")) return;
      const im = new Image();
      im.decoding = "async";
      im.src = u;
    });
  } catch {
    /* ixtiyoriy */
  }
}

export const TXT = {
  uz: {
    back: "Orqaga",
    title: "O'yin donati",
    sub: "UC, olmos va Robux kartaga o'tkazma bilan. Natija Telegram'ga ham keladi.",
    chooseGame: "O'yinni tanlang",
    choosePack: "Paketni tanlang",
    from: "{p} so'mdan",
    unavailable: "Vaqtincha mavjud emas",
    loading: "Yuklanmoqda",
    closedTitle: "Donat hozircha yopiq",
    closedText: "Tez orada qayta ochiladi. Savol bo'lsa, qo'llab-quvvatlashga yozing.",
    loadError: "Katalogni yuklab bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",
    retry: "Qayta urinish",
    support: "Qo'llab-quvvatlash",
    showMore: "Barcha paketlar",
    showLess: "Yig'ish",
    idLabel: "O'yinchi ID",
    zoneLabel: "Zone ID",
    check: "Tekshirish",
    checking: "Tekshirilmoqda",
    needId: "ID'ni kiriting",
    needZone: "Zone ID'ni kiriting",
    notVerified: "Bu o'yinda nik ko'rinmaydi, ID'ni yana bir bor tekshiring",
    found: "Akkaunt topildi",
    idWhere: "ID qayerda?",
    help: {
      "pubg-mobile": "O'yinda chap yuqoridagi avatarga bosing. Nik ostidagi raqam sizning Player ID'ingiz (10 yoki 11 raqam).",
      "free-fire": "O'yinda chap yuqoridagi profil rasmiga bosing. Nik ostidagi raqam sizning UID'ingiz.",
      "mobile-legends": "Chap yuqoridagi avatarga bosing: ID va qavs ichida Zone ID ko'rinadi, masalan 12345678 (1234).",
      _: "O'yinda profilingizni oching: ID nik ostida yoki sozlamalarda ko'rsatiladi.",
    },
    noIdCode: "ID kerak emas: to'lovdan keyin Robux kodi shu sahifada chiqadi, uni roblox.com/redeem da kiritasiz.",
    noIdLink: "ID kerak emas: to'lovdan keyin aktivatsiya havolasi shu sahifada chiqadi.",
    review: "Buyurtmani tekshiring",
    rowGame: "O'yin",
    rowPack: "Paket",
    rowAccount: "Akkaunt",
    rowDelivery: "Yetkazish",
    auto: "Avtomatik, 1-5 daqiqa",
    codeDel: "Shu sahifada va Telegram'da",
    linkDel: "Shu sahifada va Telegram'da",
    tgTitle: "Telegram orqali tasdiqlang",
    tgText: "Buyurtma Telegram akkauntingizga bog'lanadi. Sahifani yopsangiz ham natija botga keladi.",
    tgOpen: "Telegram'ni ochish",
    tgSteps: ["Botda Start tugmasini bosing", "«Tasdiqlash» tugmasini bosing", "Shu sahifaga qayting"],
    tgWait: "Tasdiqlashingizni kutyapmiz",
    tgExpired: "Vaqt tugadi, qayta urinib ko'ring.",
    tgRetry: "Qayta urinish",
    close: "Yopish",
    myOrders: "Buyurtmalarim",
    logout: "Chiqish",
    noOrders: "Hozircha buyurtma yo'q",
    stShort: {"awaiting_payment": "To'lov kutilmoqda", "delivering": "Yuborilmoqda", "delivered": "Yetkazildi", "problem": "Tekshirilmoqda"},
    contact: "Aloqa uchun Telegram yoki telefon",
    optional: "ixtiyoriy",
    contactPh: "@username yoki +998",
    agree: "Noto'g'ri ID'ga yuborilgan donat qaytarilmaydi. ID'ni diqqat bilan tekshiring.",
    note: "To'lov Uzcard yoki Humo kartadan o'tkazma orqali. Pul tushishi bilan donat avtomatik yuboriladi.",
    total: "Jami",
    next: "Davom etish",
    pay: "To'lash",
    errNet: "Ulanishda xato, qayta urinib ko'ring.",
    cancel: "Bekor qilish",
    cancelTitle: "Buyurtmani bekor qilasizmi?",
    cancelText: "Pul o'tkazgan bo'lsangiz, bekor qilmang: to'lov avtomatik topiladi.",
    cancelYes: "Ha, bekor qilish",
    cancelNo: "To'lovga qaytish",
    activeOrder: "Faol buyurtma #{id}",
    activeOpen: "Holatini ko'rish",
    product: "Donat",
    problemNote: "Hal qilyapmiz, pulingiz kuymaydi. Buyurtma raqami bilan qo'llab-quvvatlashga yozing.",
    linkT: "Aktivatsiya havolasi",
    linkH: "Havolani oching va ko'rsatmaga amal qiling. Havolani hech kimga bermang.",
    open: "Havolani ochish",
    codeT: "Robux kodi",
    codeH: "Kodni roblox.com/redeem sahifasida kiriting. Uni hech kimga bermang.",
    redeem: "roblox.com/redeem",
    copy: "Nusxalash",
    copied: "Nusxalandi",
    unit: { UC: "UC", Diamonds: "olmos", Gold: "Gold", "Delta Coins": "Delta Coins", BC: "BC", Tokens: "token", Bonds: "Bonds", Robux: "Robux" },
    names: [
      [/^Prime \(1 Month\)$/i, "Prime · 1 oy"], [/^Prime Plus \(1 Month\)$/i, "Prime Plus · 1 oy"],
      [/^Weekly Membership$/i, "Haftalik a'zolik"], [/^Monthly Membership$/i, "Oylik a'zolik"], [/^Weekly Lite$/i, "Haftalik Lite"],
      [/^Newbie Bundle$/i, "Yangi o'yinchi to'plami"], [/^Evo Access (\d+)d$/i, "Evo Access · $1 kun"], [/^Level Up Package (\d+)$/i, "Level Up · $1-daraja"],
      [/^(\d+) \+ \d+ Diamonds \(First Top-Up Bonus\)$/i, "$1 olmos ×2 (1-xarid)"],
    ],
  },
  ru: {
    back: "Назад",
    title: "Донат в игры",
    sub: "UC, алмазы и Robux переводом на карту. Результат придёт и в Telegram.",
    chooseGame: "Выберите игру",
    choosePack: "Выберите пакет",
    from: "от {p} сум",
    unavailable: "Временно недоступно",
    loading: "Загрузка",
    closedTitle: "Донат временно закрыт",
    closedText: "Скоро снова откроем. Если есть вопрос, напишите в поддержку.",
    loadError: "Не удалось загрузить каталог. Проверьте интернет и попробуйте снова.",
    retry: "Повторить",
    support: "Поддержка",
    showMore: "Все пакеты",
    showLess: "Свернуть",
    idLabel: "ID игрока",
    zoneLabel: "Zone ID",
    check: "Проверить",
    checking: "Проверяем",
    needId: "Введите ID",
    needZone: "Введите Zone ID",
    notVerified: "В этой игре ник не показывается, проверьте ID ещё раз",
    found: "Аккаунт найден",
    idWhere: "Где найти ID?",
    help: {
      "pubg-mobile": "Нажмите на аватар слева вверху. Число под ником и есть ваш Player ID (10 или 11 цифр).",
      "free-fire": "Нажмите на аватар слева вверху. Число под ником и есть ваш UID.",
      "mobile-legends": "Нажмите на аватар: видны ID и Zone ID в скобках, например 12345678 (1234).",
      _: "Откройте профиль в игре: ID указан под ником или в настройках.",
    },
    noIdCode: "ID не нужен: после оплаты код Robux появится на этой странице, активируйте его на roblox.com/redeem.",
    noIdLink: "ID не нужен: после оплаты ссылка активации появится на этой странице.",
    review: "Проверьте заказ",
    rowGame: "Игра",
    rowPack: "Пакет",
    rowAccount: "Аккаунт",
    rowDelivery: "Доставка",
    auto: "Автоматически, 1-5 минут",
    codeDel: "На этой странице и в Telegram",
    linkDel: "На этой странице и в Telegram",
    tgTitle: "Подтвердите через Telegram",
    tgText: "Заказ привяжется к вашему Telegram. Даже если закроете страницу, результат придёт в бот.",
    tgOpen: "Открыть Telegram",
    tgSteps: ["Нажмите Start в боте", "Нажмите «Подтвердить»", "Вернитесь на эту страницу"],
    tgWait: "Ждём подтверждения",
    tgExpired: "Время вышло, попробуйте ещё раз.",
    tgRetry: "Попробовать снова",
    close: "Закрыть",
    myOrders: "Мои заказы",
    logout: "Выйти",
    noOrders: "Заказов пока нет",
    stShort: {"awaiting_payment": "Ожидает оплаты", "delivering": "Отправляется", "delivered": "Доставлен", "problem": "Проверяется"},
    contact: "Telegram или телефон для связи",
    optional: "необязательно",
    contactPh: "@username или +998",
    agree: "Донат на неверный ID не возвращается. Внимательно проверьте ID.",
    note: "Оплата переводом с карты Uzcard или Humo. Как только деньги поступят, донат отправится автоматически.",
    total: "Итого",
    next: "Далее",
    pay: "Оплатить",
    errNet: "Ошибка соединения, попробуйте снова.",
    cancel: "Отменить",
    cancelTitle: "Отменить заказ?",
    cancelText: "Если вы уже перевели деньги, не отменяйте: оплата найдётся автоматически.",
    cancelYes: "Да, отменить",
    cancelNo: "Вернуться к оплате",
    activeOrder: "Активный заказ #{id}",
    activeOpen: "Посмотреть статус",
    product: "Донат",
    problemNote: "Решаем проблему, деньги не пропадут. Напишите в поддержку с номером заказа.",
    linkT: "Ссылка активации",
    linkH: "Откройте ссылку и следуйте инструкции. Никому не передавайте ссылку.",
    open: "Открыть ссылку",
    codeT: "Код Robux",
    codeH: "Введите код на roblox.com/redeem. Никому его не передавайте.",
    redeem: "roblox.com/redeem",
    copy: "Копировать",
    copied: "Скопировано",
    unit: { UC: "UC", Diamonds: "алмазов", Gold: "Gold", "Delta Coins": "Delta Coins", BC: "BC", Tokens: "токенов", Bonds: "Bonds", Robux: "Robux" },
    names: [
      [/^Prime \(1 Month\)$/i, "Prime · 1 мес"], [/^Prime Plus \(1 Month\)$/i, "Prime Plus · 1 мес"],
      [/^Weekly Membership$/i, "Недельная подписка"], [/^Monthly Membership$/i, "Месячная подписка"], [/^Weekly Lite$/i, "Недельная Lite"],
      [/^Newbie Bundle$/i, "Набор новичка"], [/^Evo Access (\d+)d$/i, "Evo Access · $1 дн"], [/^Level Up Package (\d+)$/i, "Level Up · $1 ур."],
      [/^(\d+) \+ \d+ Diamonds \(First Top-Up Bonus\)$/i, "$1 алмазов ×2 (1-я покупка)"],
    ],
  },
  en: {
    back: "Back",
    title: "Game top-up",
    sub: "UC, diamonds and Robux by card transfer. The result also comes to Telegram.",
    chooseGame: "Choose a game",
    choosePack: "Choose a pack",
    from: "from {p} UZS",
    unavailable: "Temporarily unavailable",
    loading: "Loading",
    closedTitle: "Top-up is closed for now",
    closedText: "We will reopen soon. If you have a question, contact support.",
    loadError: "Could not load the catalog. Check your connection and try again.",
    retry: "Try again",
    support: "Support",
    showMore: "All packs",
    showLess: "Show less",
    idLabel: "Player ID",
    zoneLabel: "Zone ID",
    check: "Check",
    checking: "Checking",
    needId: "Enter your ID",
    needZone: "Enter your Zone ID",
    notVerified: "This game does not show nicknames, please double-check the ID",
    found: "Account found",
    idWhere: "Where is my ID?",
    help: {
      "pubg-mobile": "Tap your avatar top left. The number under your nickname is your Player ID (10 or 11 digits).",
      "free-fire": "Tap your avatar top left. The number under your nickname is your UID.",
      "mobile-legends": "Tap your avatar: you see the ID and the Zone ID in brackets, e.g. 12345678 (1234).",
      _: "Open your in-game profile: the ID is under your nickname or in settings.",
    },
    noIdCode: "No ID needed: after payment the Robux code appears on this page, redeem it at roblox.com/redeem.",
    noIdLink: "No ID needed: after payment the activation link appears on this page.",
    review: "Review your order",
    rowGame: "Game",
    rowPack: "Pack",
    rowAccount: "Account",
    rowDelivery: "Delivery",
    auto: "Automatic, 1-5 minutes",
    codeDel: "On this page and in Telegram",
    linkDel: "On this page and in Telegram",
    tgTitle: "Confirm with Telegram",
    tgText: "The order is linked to your Telegram. Even if you close this page, the result comes to the bot.",
    tgOpen: "Open Telegram",
    tgSteps: ["Tap Start in the bot", "Tap the confirm button", "Come back to this page"],
    tgWait: "Waiting for your confirmation",
    tgExpired: "Time is up, please try again.",
    tgRetry: "Try again",
    close: "Close",
    myOrders: "My orders",
    logout: "Log out",
    noOrders: "No orders yet",
    stShort: {"awaiting_payment": "Awaiting payment", "delivering": "Sending", "delivered": "Delivered", "problem": "Being checked"},
    contact: "Telegram or phone for contact",
    optional: "optional",
    contactPh: "@username or +998",
    agree: "A top-up sent to a wrong ID cannot be refunded. Check the ID carefully.",
    note: "Pay by card transfer from Uzcard or Humo. The top-up is sent automatically once the money arrives.",
    total: "Total",
    next: "Continue",
    pay: "Pay",
    errNet: "Connection error, please try again.",
    cancel: "Cancel",
    cancelTitle: "Cancel the order?",
    cancelText: "If you already sent the money, do not cancel: the payment will be found automatically.",
    cancelYes: "Yes, cancel",
    cancelNo: "Back to payment",
    activeOrder: "Active order #{id}",
    activeOpen: "View status",
    product: "Top-up",
    problemNote: "We are fixing it, your money is safe. Contact support with your order number.",
    linkT: "Activation link",
    linkH: "Open the link and follow the instructions. Do not share the link.",
    open: "Open link",
    codeT: "Robux code",
    codeH: "Redeem the code at roblox.com/redeem. Do not share it.",
    redeem: "roblox.com/redeem",
    copy: "Copy",
    copied: "Copied",
    unit: { UC: "UC", Diamonds: "diamonds", Gold: "Gold", "Delta Coins": "Delta Coins", BC: "BC", Tokens: "tokens", Bonds: "Bonds", Robux: "Robux" },
    names: [
      [/^Prime \(1 Month\)$/i, "Prime · 1 month"], [/^Prime Plus \(1 Month\)$/i, "Prime Plus · 1 month"],
      [/^(\d+) \+ \d+ Diamonds \(First Top-Up Bonus\)$/i, "$1 diamonds ×2 (first top-up)"],
    ],
  },
};

export function makeHelpers(lang) {
  const t = TXT[lang] || TXT.uz;
  // unitRaw: katalogdagi game.unit ("110" kabi faqat raqamli nomlarga birlik qo'shiladi)
  const parse = (name, unitRaw) => {
    const raw = String(name || "").trim();
    const full = unitRaw && /^\d[\d\s.,]*$/.test(raw) ? `${raw} ${unitRaw}` : raw;
    const m = full.match(/^([\d\s.,+]+)\s+(UC|Diamonds|Gold|Delta Coins|BC|Tokens|Bonds|Robux)$/i);
    if (!m) return null;
    const key = Object.keys(t.unit).find((k) => k.toLowerCase() === m[2].toLowerCase()) || m[2];
    return { qty: m[1].trim(), unit: t.unit[key] || m[2] };
  };
  const tr = (name) => {
    for (const [re, to] of t.names) if (re.test(name)) return String(name).replace(re, to);
    return String(name || "");
  };
  const pretty = (name, unitRaw) => {
    const p = parse(name, unitRaw);
    return p ? `${p.qty} ${p.unit}` : tr(name);
  };
  return { t, parse, tr, pretty };
}
