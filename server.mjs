// SnapDance: сервер собран в один файл.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/tr.mjs
var T = [
  [/^Код не найден\. Купи(те пакет|те рубины)/, "C\xF3digo no encontrado. Compra rub\xEDes o introduce tu c\xF3digo.", "Code not found. Buy rubies or enter your code."],
  [/^Код не найден\.$/, "C\xF3digo no encontrado.", "Code not found."],
  [/^Нужно 💎 (\d+), на балансе 💎 (\d+)/, "Necesitas \u{1F48E} $1 y tienes \u{1F48E} $2. Recarga rub\xEDes.", "You need \u{1F48E} $1 and have \u{1F48E} $2. Top up rubies."],
  [/^Рубины закончились/, "Te has quedado sin rub\xEDes. Recarga el saldo.", "You're out of rubies. Top up your balance."],
  [/^Не удалось запустить генерацию/, "No se pudo iniciar la generaci\xF3n. Te hemos devuelto los rub\xEDes.", "Couldn't start the generation. Your rubies were refunded."],
  [/^Подтвердите, что у вас есть согласие/, "Confirma que tienes el consentimiento de la persona de la foto y que es mayor de 18 a\xF1os.", "Confirm you have consent from the person in the photo and that they are 18+."],
  [/^Загрузите фото человека/, "Sube una foto de la persona de cuerpo entero.", "Upload a full-body photo of the person."],
  [/^Фото не найдено/, "No encontramos la foto: s\xFAbela otra vez.", "Photo not found: please upload it again."],
  [/^Ролик не найден/, "No encontramos el v\xEDdeo: s\xFAbelo otra vez.", "Video not found: please upload it again."],
  [/^Нужно фото: JPG/, "Necesitamos una foto: JPG, PNG o WEBP.", "A photo is needed: JPG, PNG or WEBP."],
  [/^Нужен видеофайл/, "Necesitamos un v\xEDdeo: MP4, MOV o WEBM.", "A video file is needed: MP4, MOV or WEBM."],
  [/^Файл слишком большой \(максимум (\d+) МБ\)/, "El archivo es demasiado grande (m\xE1ximo $1 MB).", "The file is too large (max $1 MB)."],
  [/^Файл пустой или повреждён/, "El archivo est\xE1 vac\xEDo o da\xF1ado.", "The file is empty or damaged."],
  [/^Ролик (\d+) сек — нужно не больше 30/, "El v\xEDdeo dura $1 s: m\xE1ximo 30. Rec\xF3rtalo en la galer\xEDa del m\xF3vil.", "The clip is $1 s long: 30 max. Trim it in your phone's gallery."],
  [/^Ролик слишком короткий/, "El v\xEDdeo es demasiado corto: hacen falta al menos 2\u20133 segundos de baile.", "The clip is too short: at least 2\u20133 seconds of dancing needed."],
  [/^Не получилось прочитать ролик/, "No pudimos leer el v\xEDdeo. Prueba con un MP4 del m\xF3vil.", "Couldn't read the clip. Try an MP4 from your phone."],
  [/^Не получилось прочитать видео/, "No pudimos leer el v\xEDdeo.", "Couldn't read the video."],
  [/^Неверный файл/, "Archivo no v\xE1lido.", "Invalid file."],
  [/^Некорректный запрос/, "Solicitud no v\xE1lida.", "Invalid request."],
  [/^Некорректный платёж/, "Pago no v\xE1lido.", "Invalid payment."],
  [/^Слишком большой запрос/, "La solicitud es demasiado grande.", "The request is too large."],
  [/^Пакет не найден/, "Paquete no encontrado.", "Pack not found."],
  [/^Оплата ещё не подключена/, "Los pagos a\xFAn no est\xE1n activados.", "Payments aren't enabled yet."],
  [/^Платёж ещё не подтверждён/, "El pago a\xFAn no est\xE1 confirmado. Recarga la p\xE1gina en un minuto.", "The payment isn't confirmed yet. Reload the page in a minute."],
  [/^Оплата: /, "No se pudo abrir el pago. Int\xE9ntalo m\xE1s tarde o escr\xEDbenos.", "Couldn't open checkout. Try again later or contact us."],
  [/^Видео не найдено/, "V\xEDdeo no encontrado.", "Video not found."],
  [/^Дождитесь окончания генерации/, "Espera a que termine la generaci\xF3n.", "Wait until the generation finishes."],
  [/^Не получилось придумать подпись/, "No se pudo generar el texto.", "Couldn't write a caption."],
  [/^На сервере не задан FAL_KEY/, "El servicio est\xE1 en mantenimiento. Int\xE9ntalo m\xE1s tarde.", "The service is under maintenance. Try again later."],
  [/^Не найдено$/, "No encontrado.", "Not found."],
  [/^Пока TikTok не одобрил приложение/, "Hasta que TikTok apruebe la app, solo se puede publicar en cuentas privadas y como \xABSolo yo\xBB.", "Until TikTok approves the app, posting only works for private accounts as \u201COnly me\u201D."],
  [/^TikTok: на сегодня лимит публикаций/, "TikTok: has llegado al l\xEDmite de publicaciones de hoy. Int\xE9ntalo ma\xF1ana.", "TikTok: you've hit today's posting limit. Try tomorrow."],
  [/^TikTok запретил этому аккаунту/, "TikTok ha bloqueado las publicaciones de esta cuenta.", "TikTok has blocked posting for this account."],
  [/^TikTok: дневной лимит приложения/, "TikTok: se alcanz\xF3 el l\xEDmite diario de la app. Int\xE9ntalo m\xE1s tarde.", "TikTok: the app's daily limit is reached. Try later."],
  [/^Выберите, кто увидит видео/, "Elige qui\xE9n podr\xE1 ver el v\xEDdeo.", "Choose who can see the video."],
  [/^TikTok: слишком часто/, "TikTok: demasiadas solicitudes. Espera un minuto.", "TikTok: too many requests. Wait a minute."],
  [/^(Вход в TikTok устарел|Нет разрешения на публикацию|Подключите TikTok)/, "Conecta TikTok de nuevo.", "Please connect TikTok again."],
  [/^Публикация в TikTok ещё не настроена/, "La publicaci\xF3n en TikTok a\xFAn no est\xE1 configurada.", "Posting to TikTok isn't set up yet."],
  [/^TikTok принимает от этого аккаунта видео до (\d+)/, "TikTok acepta v\xEDdeos de hasta $1 s en esta cuenta.", "TikTok accepts videos up to $1 s for this account."],
  [/^Рекламный контент нельзя/, "El contenido de marca no puede ser privado (\xABSolo yo\xBB).", "Branded content can't be set to \u201COnly me\u201D."],
  [/^Видео не найдено/, "No encontramos el v\xEDdeo.", "Video not found."],
  [/^TikTok не (дал|принял)/, "TikTok no respondi\xF3 bien. Int\xE9ntalo otra vez.", "TikTok didn't respond properly. Please try again."],
  [/^Внутренняя ошибка сервера/, "Error interno del servidor. Int\xE9ntalo de nuevo.", "Internal server error. Please try again."]
];
var langOf = (req) => {
  const l = String(req.headers["x-lang"] || "").toLowerCase();
  return l === "en" || l === "ru" ? l : ["fr", "de", "sv"].includes(l) ? "en" : "es";
};
function tr(msg, lang) {
  if (lang === "ru" || !msg) return msg;
  for (const [re, es, en] of T) {
    const m = msg.match(re);
    if (m) return (lang === "en" ? en : es).replace(/\$(\d)/g, (_, i) => m[i] ?? "");
  }
  return msg;
}

// src/server.mjs
import http from "node:http";
import fs6 from "node:fs";
import path6 from "node:path";
import crypto3 from "node:crypto";
import { fileURLToPath } from "node:url";

// src/db.mjs
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
var DATA_DIR = process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.DATA_DIR || path.resolve("data");
var PERSISTENT = Boolean(process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.DATA_DIR);
var FILE = path.join(DATA_DIR, "snapdance-db.json");
var DEFAULT_PACKS = [
  { id: "start", credits: 200, price: 14.99, name: { es: "Inicio", en: "Starter", ru: "\u0421\u0442\u0430\u0440\u0442" }, popular: false },
  { id: "pop", credits: 600, price: 39.99, name: { es: "Tendencia", en: "Trend", ru: "\u0422\u0440\u0435\u043D\u0434" }, popular: true },
  { id: "pro", credits: 1500, price: 89.99, name: { es: "Estudio", en: "Studio", ru: "\u0421\u0442\u0443\u0434\u0438\u044F" }, popular: false }
];
var empty = () => ({
  keys: {},
  // KEY -> { credits, email, created, source, note, spent }
  orders: [],
  // { id, key, email, pack, credits, amount, currency, created }
  jobs: [],
  // задачи генерации танца
  uploads: {},
  // file -> { key, created }
  settings: { packs: DEFAULT_PACKS, currency: "eur", marketing: { ga4: "", fbPixel: "", tiktokPixel: "", gscMeta: "", enableAIOpt: true } }
});
var db = empty();
try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(FILE)) db = { ...empty(), ...JSON.parse(fs.readFileSync(FILE, "utf8")) };
} catch (e) {
  console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0431\u0430\u0437\u0443:", e.message);
}
var timer = null;
function save() {
  clearTimeout(timer);
  timer = setTimeout(flush, 200);
}
function flush() {
  try {
    const tmp = FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, FILE);
  } catch (e) {
    console.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0431\u0430\u0437\u0443:", e.message);
  }
}
process.on("SIGTERM", () => {
  flush();
  process.exit(0);
});
var ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newKey() {
  let k;
  do {
    const b = crypto.randomBytes(12);
    const chars = [...b].map((x) => ALPHABET[x % ALPHABET.length]).join("");
    k = `SD-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
  } while (db.keys[k]);
  return k;
}
var normKey = (k) => String(k || "").trim().toUpperCase();
var newId = () => crypto.randomBytes(8).toString("hex");

// src/fal.mjs
var fal_exports = {};
__export(fal_exports, {
  COST_PER_IMAGE: () => COST_PER_IMAGE,
  MODEL: () => MODEL,
  RESOLUTION: () => RESOLUTION,
  UserError: () => UserError,
  falError: () => falError,
  falFetch: () => falFetch,
  falKey: () => falKey,
  probe: () => probe,
  submit: () => submit
});
var MODEL = process.env.FAL_MODEL || "fal-ai/nano-banana-pro/edit";
var RESOLUTION = process.env.FAL_RESOLUTION || "2K";
var COST_PER_IMAGE = parseFloat(process.env.FAL_COST_PER_IMAGE || "0.15");
var UserError = class extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
};
var KEEP_DAYS = Math.max(1, parseInt(process.env.VIDEO_KEEP_DAYS, 10) || 7);
function falKey() {
  const k = (process.env.FAL_KEY || process.env.FAL_API_KEY || "").trim();
  if (!k) throw new UserError("\u041D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D FAL_KEY. Railway \u2192 \u0441\u0435\u0440\u0432\u0438\u0441 \u2192 Variables.", 500);
  return k;
}
async function falFetch(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    // результаты нейросети в облаке fal.ai удаляются сами через KEEP_DAYS дней
    headers: { authorization: "Key " + falKey(), "content-type": "application/json", "X-Fal-Store-IO": "0", "X-Fal-Object-Lifecycle-Preference": JSON.stringify({ expiration_duration_seconds: KEEP_DAYS * 86400 }), ...opts.headers || {} }
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }
  return { ok: res.ok, status: res.status, data };
}
function falError(status, data) {
  let d = data?.detail ?? data?.error ?? data?.message ?? data?.raw ?? "";
  if (Array.isArray(d)) d = d.map((x) => x.msg || JSON.stringify(x)).join("; ");
  else if (typeof d === "object") d = JSON.stringify(d);
  d = String(d);
  if (status === 402 || /balance|credit|locked|billing/i.test(d)) return { msg: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.", admin: "\u041D\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435 fal.ai \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F \u0431\u0430\u043B\u0430\u043D\u0441." };
  if (status === 401 || status === 403) return { msg: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.", admin: `fal.ai \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u043A\u043B\u044E\u0447 (${status}).` };
  if (/nsfw|safety|content policy|flagged/i.test(d)) return { msg: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0435 \u043F\u0440\u043E\u0448\u0451\u043B \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442.", admin: d.slice(0, 200) };
  return { msg: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044E. \u041A\u0440\u0435\u0434\u0438\u0442\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u044B, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.", admin: `(${status}) ${d.slice(0, 300)}` };
}
async function submit(input) {
  const url = `https://queue.fal.run/${MODEL}`;
  const full = { ...input, aspect_ratio: input.aspect_ratio, resolution: RESOLUTION };
  let r = await falFetch(url, { method: "POST", body: JSON.stringify(full) });
  if (r.status === 422) {
    const { aspect_ratio, resolution, ...base } = full;
    r = await falFetch(url, { method: "POST", body: JSON.stringify(base) });
  }
  return r;
}
async function probe() {
  const key = (process.env.FAL_KEY || process.env.FAL_API_KEY || "").trim();
  if (!key) return { ok: false, text: "FAL_KEY \u043D\u0435 \u0437\u0430\u0434\u0430\u043D" };
  try {
    const app = MODEL.split("/").slice(0, 2).join("/");
    const r = await fetch(`https://queue.fal.run/${app}/requests/00000000-0000-0000-0000-000000000000/status`, { headers: { authorization: "Key " + key } });
    const t = await r.text();
    if (/balance|locked|billing/i.test(t)) return { ok: false, text: "\u041A\u043B\u044E\u0447 \u0432\u0435\u0440\u043D\u044B\u0439, \u043D\u043E \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F \u0431\u0430\u043B\u0430\u043D\u0441 fal.ai" };
    if (r.status === 401 || r.status === 403) return { ok: false, text: "fal.ai \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u043A\u043B\u044E\u0447" };
    return { ok: true, text: "\u041A\u043B\u044E\u0447 \u043F\u0440\u0438\u043D\u044F\u0442" };
  } catch (e) {
    return { ok: false, text: "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 fal.ai: " + e.message };
  }
}

// src/stripe.mjs
import crypto2 from "node:crypto";
var SK = () => (process.env.STRIPE_SECRET_KEY || "").trim();
var stripeEnabled = () => /^(sk|rk)_/.test(SK());
var stripeMode = () => /_live_/.test(SK()) ? "live" : /_test_/.test(SK()) ? "test" : "";
var webhookEnabled = () => Boolean((process.env.STRIPE_WEBHOOK_SECRET || "").trim());
var STRIPE_API = process.env.STRIPE_API_BASE || "https://api.stripe.com";
function form(obj, prefix = "", out = []) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === void 0 || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") form(v, key, out);
    else out.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(v)));
  }
  return out.join("&");
}
async function stripe(method, path7, body2) {
  const res = await fetch(STRIPE_API + path7, {
    method,
    headers: { authorization: "Bearer " + SK(), "content-type": "application/x-www-form-urlencoded" },
    body: body2 ? form(body2) : void 0
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = String(data?.error?.message || `\u043E\u0448\u0438\u0431\u043A\u0430 ${res.status}`);
    console.error("Stripe:", res.status, msg);
    throw new UserError(explain(msg, res.status), 502);
  }
  return data;
}
function explain(msg, status) {
  if (status === 401 || /invalid api key|no api key|expired api key/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: Stripe \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u043A\u043B\u044E\u0447. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 STRIPE_SECRET_KEY \u0432 Railway \u2192 Variables (\u043A\u043B\u044E\u0447 sk_live_\u2026 \u0438\u043B\u0438 sk_test_\u2026 \u0446\u0435\u043B\u0438\u043A\u043E\u043C, \u0431\u0435\u0437 \u043F\u0440\u043E\u0431\u0435\u043B\u043E\u0432).";
  if (/url/i.test(msg) && /valid|invalid/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: Stripe \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u0430\u0434\u0440\u0435\u0441 \u0441\u0430\u0439\u0442\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 PUBLIC_URL \u0432 Railway \u2192 Variables: https://\u0432\u0430\u0448-\u0430\u0434\u0440\u0435\u0441, \u0431\u0435\u0437 / \u0432 \u043A\u043E\u043D\u0446\u0435.";
  if (/live charges|activate|activation|account.*(not|cannot)|charges_enabled/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Stripe \u0435\u0449\u0451 \u043D\u0435 \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D \u0434\u043B\u044F \u043F\u0440\u0438\u0451\u043C\u0430 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439. \u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044E \u0432 Stripe (\u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u0438\u0437\u043D\u0435\u0441\u0430 \u0438 \u0431\u0430\u043D\u043A\u043E\u0432\u0441\u043A\u0438\u0439 \u0441\u0447\u0451\u0442) \u0438\u043B\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u043A\u043B\u044E\u0447 sk_test_\u2026.";
  if (/permission|restricted/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: \u0443 \u043A\u043B\u044E\u0447\u0430 Stripe \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u0430\u0432. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 Secret key (sk_\u2026) \u0438\u043B\u0438 \u0434\u0430\u0439\u0442\u0435 \u043A\u043B\u044E\u0447\u0443 \u043F\u0440\u0430\u0432\u0430 \u043D\u0430 Checkout Sessions.";
  if (/currency/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: Stripe \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u044D\u0442\u0443 \u0432\u0430\u043B\u044E\u0442\u0443 \u0434\u043B\u044F \u0432\u0430\u0448\u0435\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u041F\u043E\u043C\u0435\u043D\u044F\u0439\u0442\u0435 \u0432\u0430\u043B\u044E\u0442\u0443 \u043F\u0430\u043A\u0435\u0442\u043E\u0432 \u0432 \u0430\u0434\u043C\u0438\u043D\u043A\u0435.";
  if (/amount/i.test(msg)) return "\u041E\u043F\u043B\u0430\u0442\u0430: Stripe \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u0441\u0443\u043C\u043C\u0443 \u043F\u0430\u043A\u0435\u0442\u0430 (\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F?). \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0446\u0435\u043D\u044B \u043F\u0430\u043A\u0435\u0442\u043E\u0432 \u0432 \u0430\u0434\u043C\u0438\u043D\u043A\u0435.";
  return "\u041E\u043F\u043B\u0430\u0442\u0430: Stripe \u043E\u0442\u0432\u0435\u0442\u0438\u043B \u043E\u0448\u0438\u0431\u043A\u043E\u0439 \u2014 " + msg.slice(0, 200);
}
async function check() {
  if (!stripeEnabled()) return { ok: false, text: "\u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D (STRIPE_SECRET_KEY)" };
  try {
    await stripe("GET", "/v1/checkout/sessions?limit=1");
    return { ok: true, text: `\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D (${stripeMode() === "live" ? "\u0431\u043E\u0435\u0432\u043E\u0439 \u0440\u0435\u0436\u0438\u043C" : "\u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u0440\u0435\u0436\u0438\u043C"})` };
  } catch (e) {
    return { ok: false, text: e.message };
  }
}
function createCheckout({ pack, currency: currency2, key, origin: origin2, lang, brand }) {
  return stripe("POST", "/v1/checkout/sessions", {
    mode: "payment",
    locale: ["es", "en", "ru"].includes(lang) ? lang : "es",
    success_url: `${origin2}${HOME_PATH[lang] || "/"}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin2}${HOME_PATH[lang] || "/"}?canceled=1`,
    allow_promotion_codes: "true",
    line_items: {
      0: {
        quantity: 1,
        price_data: {
          currency: currency2,
          unit_amount: Math.round(pack.price * 100),
          product_data: {
            name: `${brand} \u2014 ${pack.name?.[lang] || pack.name?.es || pack.name?.en || pack.name?.ru || pack.id}`,
            description: { en: `${pack.credits} rubies for AI dance videos`, ru: `${pack.credits} \u0440\u0443\u0431\u0438\u043D\u043E\u0432 \u043D\u0430 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u043B\u044C\u043D\u044B\u0435 \u0432\u0438\u0434\u0435\u043E`, es: `${pack.credits} rub\xEDes para v\xEDdeos de baile con IA` }[lang] || `${pack.credits} rub\xEDes para v\xEDdeos de baile con IA`
          }
        }
      }
    },
    metadata: { pack: pack.id, credits: pack.credits, key: key || "" }
  });
}
var retrieveSession = (id) => stripe("GET", `/v1/checkout/sessions/${encodeURIComponent(id)}`);
function verifyWebhook(raw, header) {
  const secret = (process.env.STRIPE_WEBHOOK_SECRET || "").trim();
  if (!secret || !header) return null;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const t = parts.t;
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length) return null;
  if (Math.abs(Date.now() / 1e3 - Number(t)) > 600) return null;
  const expected = crypto2.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  const ok = sigs.some((s) => s.length === expected.length && crypto2.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
  if (!ok) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// src/engine.mjs
import fs2 from "node:fs";
import path2 from "node:path";
var MEDIA_DIR = path2.join(DATA_DIR, "media");
fs2.mkdirSync(MEDIA_DIR, { recursive: true });
var TIMEOUT = 25 * 60 * 1e3;
async function submit2(endpoint, input, optional = []) {
  const url = `https://queue.fal.run/${endpoint}`;
  let r = await falFetch(url, { method: "POST", body: JSON.stringify(input) });
  if (r.status === 422 && optional.length) {
    const slim = { ...input };
    for (const k of optional) delete slim[k];
    r = await falFetch(url, { method: "POST", body: JSON.stringify(slim) });
  }
  if (r.ok && r.data.request_id) return { ok: true, job: { endpoint, statusUrl: r.data.status_url, responseUrl: r.data.response_url, started: Date.now() } };
  return { ok: false, error: falError(r.status, r.data), status: r.status, data: r.data };
}
async function check2(job) {
  if (!job) return { state: "failed", error: "\u043D\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438" };
  const st = await falFetch(job.statusUrl);
  if (!st.ok) return st.status >= 400 && st.status < 500 ? { state: "failed", error: falError(st.status, st.data).admin } : { state: "working" };
  if (st.data.status !== "COMPLETED") return Date.now() - job.started > TIMEOUT ? { state: "failed", error: "\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043E\u043B\u0433\u043E" } : { state: "working", queue: st.data.queue_position ?? null };
  const out = await falFetch(job.responseUrl);
  if (!out.ok) return { state: "failed", error: falError(out.status, out.data).admin };
  if (out.data?.error) return { state: "failed", error: String(out.data.error).slice(0, 300) };
  return { state: "done", data: out.data };
}
var urlOf = (x) => typeof x === "string" ? x : x?.url;
var imagesOf = (d) => (d?.images || (d?.image ? [d.image] : [])).map(urlOf).filter(Boolean);
var videoOf = (d) => urlOf(d?.video);
var EXT = { "video/webm": "webm", "image/png": "png", "image/webp": "webp", "image/jpeg": "jpg", "audio/mpeg": "mp3", "audio/mp3": "mp3", "audio/wav": "wav", "audio/x-wav": "wav", "video/mp4": "mp4", "video/quicktime": "mov" };
var extFor = (type, fallback) => EXT[String(type || "").split(";")[0].trim()] || fallback;
function removeMedia(prefix) {
  for (const f of fs2.readdirSync(MEDIA_DIR)) if (f.startsWith(prefix)) fs2.rmSync(path2.join(MEDIA_DIR, f), { force: true });
}
async function saveRemote(url, name, fallbackExt) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u0444\u0430\u0439\u043B");
  const ext = extFor(r.headers.get("content-type"), fallbackExt);
  removeMedia(name + ".");
  const file = `${name}.${ext}`;
  fs2.writeFileSync(path2.join(MEDIA_DIR, file), Buffer.from(await r.arrayBuffer()));
  return `/media/${file}`;
}
var TYPE = { webm: "video/webm", m4v: "video/mp4", jpg: "image/jpeg", png: "image/png", webp: "image/webp", mp3: "audio/mpeg", wav: "audio/wav", mp4: "video/mp4", mov: "video/quicktime" };
var fileOf = (mediaPath) => path2.join(MEDIA_DIR, String(mediaPath).replace(/^\/media\//, "").replace(/\?.*$/, ""));
function cleanOrigin(u) {
  let v = String(u || "").trim().replace(/^["']|["']$/g, "");
  if (!v) return "";
  if (!/^https?:\/\//i.test(v)) v = "https://" + v;
  try {
    return new URL(v).origin;
  } catch {
    return "";
  }
}
var ORIGIN = cleanOrigin(process.env.PUBLIC_URL);
function noteOrigin(o) {
  if (!process.env.PUBLIC_URL && o && !/localhost|127\.0\.0\.1/.test(o)) ORIGIN = o.replace(/\/$/, "");
}
var publicUrl = (mediaPath) => ORIGIN && mediaPath ? ORIGIN + String(mediaPath).replace(/\?.*$/, "") : "";
var ref = (mediaPath) => publicUrl(mediaPath) || toDataUrl(mediaPath);
function toDataUrl(mediaPath) {
  const f = fileOf(mediaPath);
  const ext = path2.extname(f).slice(1);
  return `data:${TYPE[ext] || "application/octet-stream"};base64,${fs2.readFileSync(f).toString("base64")}`;
}
var mediaExists = (mediaPath) => !!mediaPath && fs2.existsSync(fileOf(mediaPath));
function serveMedia(req, res, name) {
  if (!/^[\w-]+\.(jpg|png|webp|mp3|wav|mp4|mov|webm|m4v)$/.test(name)) return false;
  const file = path2.join(MEDIA_DIR, name);
  if (!fs2.existsSync(file)) return false;
  const size = fs2.statSync(file).size;
  const type = TYPE[path2.extname(name).slice(1)];
  const base = { "content-type": type, "accept-ranges": "bytes", "cache-control": "public, max-age=604800", "x-content-type-options": "nosniff" };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
  if (range) {
    let start = range[1] === "" ? size - Number(range[2]) : Number(range[1]);
    let end = range[1] !== "" && range[2] !== "" ? Number(range[2]) : size - 1;
    if (isNaN(start) || start < 0 || start >= size || end < start) {
      res.writeHead(416, { "content-range": `bytes */${size}` });
      res.end();
      return true;
    }
    end = Math.min(end, size - 1);
    res.writeHead(206, { ...base, "content-range": `bytes ${start}-${end}/${size}`, "content-length": end - start + 1 });
    fs2.createReadStream(file, { start, end }).pipe(res);
    return true;
  }
  res.writeHead(200, { ...base, "content-length": size });
  if (req.method === "HEAD") {
    res.end();
    return true;
  }
  fs2.createReadStream(file).pipe(res);
  return true;
}
function diskUsage() {
  let bytes = 0, files = 0;
  for (const f of fs2.readdirSync(MEDIA_DIR)) {
    bytes += fs2.statSync(path2.join(MEDIA_DIR, f)).size;
    files++;
  }
  return { bytes, files };
}
async function saveUpload(req, name, ext, limit) {
  const file = `${name}.${ext}`, full = path2.join(MEDIA_DIR, file);
  let size = 0;
  const out = fs2.createWriteStream(full);
  try {
    for await (const c of req) {
      size += c.length;
      if (size > limit) throw new UserError(`\u0424\u0430\u0439\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C ${Math.round(limit / 1e6)} \u041C\u0411).`, 413);
      if (!out.write(c)) await new Promise((r) => out.once("drain", r));
    }
    await new Promise((ok, no) => out.end((e) => e ? no(e) : ok()));
  } catch (e) {
    out.destroy();
    fs2.rmSync(full, { force: true });
    throw e;
  }
  if (size < 1e3) {
    fs2.rmSync(full, { force: true });
    throw new UserError("\u0424\u0430\u0439\u043B \u043F\u0443\u0441\u0442\u043E\u0439 \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D.");
  }
  return { path: `/media/${file}`, size };
}

// src/catalog.mjs
// Нейросети для «повторить танец» (фото + ролик). Активная выбирается в админке: «Пакеты и цены».
// kind — формат запроса к fal.ai; vendor — кому уходят файлы (важно для согласия в iOS-приложении); usd — за секунду результата.
var TREND_MODELS = [
  { id: "mc26", tier: 1, name: "Kling 2.6", vendor: "Kuaishou", kind: "motion", ep: "fal-ai/kling-video/v2.6/standard/motion-control", usd: 0.07, elements: false },
  { id: "mc26p", tier: 2, name: "Kling 2.6 Pro", vendor: "Kuaishou", kind: "motion", ep: "fal-ai/kling-video/v2.6/pro/motion-control", usd: 0.112, elements: false },
  { id: "mc3s", tier: 2, name: "Kling 3 Standard", vendor: "Kuaishou", kind: "motion", ep: "fal-ai/kling-video/v3/standard/motion-control", usd: 0.126, elements: true },
  { id: "mc3p", tier: 3, name: "Kling 3 Pro", vendor: "Kuaishou", kind: "motion", ep: "fal-ai/kling-video/v3/pro/motion-control", usd: 0.168, elements: true },
  // берёт деньги и за секунды ролика-образца: 2 × $0.094
  { id: "kling4", tier: 3, name: "Kling 4 (720p)", vendor: "Kuaishou", kind: "kling4", ep: "kling/v4/reference-to-video", usd: 0.188 },
  { id: "wanmotion", tier: 1, name: "Wan Motion (Wan 2.2)", vendor: "Alibaba", kind: "wanmotion", ep: "fal-ai/wan-motion", usd: 0.06 },
  // обе берут деньги и за ролик-образец: 2 × $0.10
  { id: "happywan", tier: 3, name: "Happy Wan (720p)", vendor: "Alibaba", kind: "happywan", ep: "alibaba/happy-wan/reference-to-video", usd: 0.2 },
  { id: "wan3", tier: 3, name: "Wan 3.0 (720p)", vendor: "Alibaba", kind: "wan3", ep: "alibaba/wan-3.0/reference-to-video", usd: 0.2 }
];
// Приложение iOS до версии 2.1 спрашивает согласие только на Kling (Kuaishou), поэтому другим компаниям его файлы не отправляем.
var oldApp = (req) => { const m = /SnapDanceApp\/(\d+(?:\.\d+)?)/.exec(String(req?.headers?.["x-client"] || "")); return !!m && parseFloat(m[1]) < 2.1; };
// С версии 2.2 у приложения своя модель (db.settings.appModel): согласие в нём называет и Kuaishou, и Alibaba.
var newApp = (req) => { const m = /SnapDanceApp\/(\d+(?:\.\d+)?)/.exec(String(req?.headers?.["x-client"] || "")); return !!m && parseFloat(m[1]) >= 2.2; };
var APP_MODELS = ["happywan", "mc3p"];
var appMotion = (old, newer) => newer ? TREND_MODELS.find((x) => x.id === (APP_MODELS.includes(db.settings.appModel) ? db.settings.appModel : "happywan")) : motionModel(old);
function motionModel(old) {
  const m = TREND_MODELS.find((x) => x.id === db.settings.motionModel) || TREND_MODELS[0];
  return old && m.vendor !== "Kuaishou" ? TREND_MODELS[0] : m;
}
// Сайт: клиент сам выбирает нейросеть, цена = себестоимость × 4. Приложение iPhone этого не касается.
var SITE_MODELS = [{ id: "mc3p", name: "Standard" }, { id: "happywan", name: "Premium" }];
var SITE_MARKUP = 4;
var isApp = (req) => /SnapDanceApp\//.test(String(req?.headers?.["x-client"] || ""));
var siteDefault = () => SITE_MODELS.some((m) => m.id === db.settings.motionModel) ? db.settings.motionModel : "mc3p";
var STYLE_MODELS = [
  {
    id: "hailuo512",
    tier: 1,
    name: "Hailuo 02 \xB7 512p",
    note: "\u041C\u044F\u0433\u043A\u0430\u044F \xAB\u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043D\u0430\u044F\xBB \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430",
    usd: 0.017,
    durs: [6, 10],
    audio: false,
    ep: "fal-ai/minimax/hailuo-02/standard/image-to-video",
    input: (img, p, d) => ({ prompt: p, image_url: img, duration: String(d), resolution: "512P", prompt_optimizer: false })
  },
  {
    id: "hailuo768",
    tier: 1,
    name: "Hailuo 02 \xB7 768p",
    note: "\u0427\u0451\u0442\u0447\u0435, \u0445\u043E\u0440\u043E\u0448\u0438\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F",
    usd: 0.045,
    durs: [6, 10],
    audio: false,
    ep: "fal-ai/minimax/hailuo-02/standard/image-to-video",
    input: (img, p, d) => ({ prompt: p, image_url: img, duration: String(d), resolution: "768P", prompt_optimizer: false })
  },
  {
    id: "kling25",
    tier: 2,
    name: "Kling 2.5 Turbo Pro",
    note: "\u041F\u043B\u0430\u0432\u043D\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F, \u0434\u0435\u0440\u0436\u0438\u0442 \u043B\u0438\u0446\u043E",
    usd: 0.07,
    durs: [5, 10],
    audio: false,
    ep: "fal-ai/kling-video/v2.5-turbo/pro/image-to-video",
    input: (img, p, d) => ({ prompt: p, image_url: img, duration: String(d), negative_prompt: "blur, distorted face, extra limbs, deformed hands" })
  },
  {
    id: "veo31fast",
    tier: 2,
    name: "Veo 3.1 Fast",
    note: "\u0421\u043E \u0437\u0432\u0443\u043A\u043E\u043C, \u043E\u0447\u0435\u043D\u044C \u0440\u0435\u0430\u043B\u0438\u0441\u0442\u0438\u0447\u043D\u043E",
    usd: 0.15,
    durs: [4, 6, 8],
    audio: true,
    ep: "fal-ai/veo3.1/fast/image-to-video",
    input: (img, p, d) => ({ prompt: p, image_url: img, aspect_ratio: "9:16", duration: `${d}s`, resolution: "720p", generate_audio: true })
  },
  {
    id: "kling3",
    tier: 3,
    name: "Kling 3 Pro",
    note: "\u0422\u043E\u043F \u043F\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F\u043C \u0438 \u043B\u0438\u0446\u0443, \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C",
    usd: 0.168,
    durs: [5, 8, 10, 15],
    audio: true,
    elements: true,
    ep: "fal-ai/kling-video/v3/pro/image-to-video",
    input: (img, p, d, face, refs) => ({ prompt: `@Element1 is the person in the image. ${p}`, start_image_url: img, duration: String(d), generate_audio: true, elements: [{ frontal_image_url: face, reference_image_urls: refs }] })
  },
  {
    id: "veo31",
    tier: 3,
    name: "Veo 3.1",
    note: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0438 \u0437\u0432\u0443\u043A",
    usd: 0.4,
    durs: [4, 6, 8],
    audio: true,
    ep: "fal-ai/veo3.1/image-to-video",
    input: (img, p, d) => ({ prompt: p, image_url: img, aspect_ratio: "9:16", duration: `${d}s`, resolution: "720p", generate_audio: true })
  }
];
var FRAME_MODELS = [
  { id: "nbpro", name: "Nano Banana Pro", ep: "fal-ai/nano-banana-pro/edit", usd: 0.15 },
  { id: "nb", name: "Nano Banana", ep: "fal-ai/nano-banana/edit", usd: 0.039 },
  { id: "none", name: "\u0411\u0435\u0437 \u043A\u0430\u0434\u0440\u0430", ep: "", usd: 0 }
];
var FACE_EP = process.env.FAL_FACESWAP_MODEL || "half-moon-ai/ai-face-swap/faceswapvideo";
var UPSCALE_EP = "fal-ai/topaz/upscale/video";
var FX = { eur: 1.05, usd: 1, gbp: 1.25 };
var DEFAULT_ECON = {
  markup: 3,
  // во сколько раз клиент платит больше себестоимости fal.ai
  feePct: 4,
  // комиссия Stripe с запасом (карты из других стран + конвертация), %
  feeFixed: 0.3,
  // фиксированная часть комиссии Stripe, в валюте пакетов
  vat: 0,
  // НДС / IVA, если цены пакетов его включают, %
  fx: null,
  // курс валюты пакетов к $; null — по умолчанию для валюты
  lockUsd: 0.1,
  // face-lock: оценка $ за секунду (точной цены fal.ai не публикует)
  enhanceUsd: 0.04,
  // Topaz 1080p + 60 кадров, $ за секунду
  failReserve: 10,
  // запас на неудачные генерации, % (их стоимость fal.ai списывает, а клиенту возвращаем)
  usd: {}
  // свои цены fal.ai за модели, если поменялись: { modelId: $ }
};
db.settings.econ ||= {};
function econ() {
  const e = { ...DEFAULT_ECON, ...db.settings.econ, usd: { ...db.settings.econ?.usd || {} } };
  const cur = db.settings.currency || "eur";
  e.fxRate = Number(e.fx) > 0 ? Number(e.fx) : FX[cur] || 1;
  return e;
}
var usdOf = (m) => {
  const o = econ().usd[m.id];
  return Number(o) > 0 ? Number(o) : m.usd;
};
function rubyValueUsd() {
  const e = econ();
  const packs2 = db.settings.packs || [];
  if (!packs2.length) return 0.05;
  const net = packs2.map((p) => {
    const afterVat = p.price / (1 + (e.vat || 0) / 100);
    const afterFee = afterVat - p.price * (e.feePct / 100) - e.feeFixed;
    return Math.max(1e-4, afterFee / p.credits) * e.fxRate;
  });
  return Math.min(...net);
}
var rubiesPerUsd = () => econ().markup * (1 + econ().failReserve / 100) / rubyValueUsd();
function rates() {
  const k = rubiesPerUsd(), e = econ();
  const r2 = (x) => Math.round(x * 100) / 100;
  return {
    k,
    trend: Object.fromEntries(TREND_MODELS.map((m) => [m.id, r2(usdOf(m) * k)])),
    style: Object.fromEntries(STYLE_MODELS.map((m) => [m.id, r2(usdOf(m) * k)])),
    frame: Object.fromEntries(FRAME_MODELS.map((m) => [m.id, Math.ceil(usdOf(m) * k)])),
    lock: r2(e.lockUsd * k),
    enhance: r2(e.enhanceUsd * k)
  };
}
function siteRates() {
  const k = SITE_MARKUP / rubyValueUsd();
  return {
    trend: Object.fromEntries(SITE_MODELS.map((s) => [s.id, Math.round(usdOf(TREND_MODELS.find((m) => m.id === s.id)) * k * 100) / 100])),
    frame: Object.fromEntries(FRAME_MODELS.map((m) => [m.id, Math.ceil(usdOf(m) * k)]))
  };
}
function quote(o) {
  const R = o.site && o.mode === "trend" ? { ...rates(), ...siteRates() } : rates();
  const secs = Math.max(1, Math.ceil(o.seconds || 0));
  const parts = {
    frame: R.frame[o.frame] ?? 0,
    video: Math.ceil(secs * (o.mode === "trend" ? R.trend[o.model] ?? R.trend.mc3p : R.style[o.model] ?? R.style.kling25)),
    lock: o.faceLock ? Math.ceil(secs * R.lock) : 0,
    enhance: o.enhance ? Math.ceil(secs * R.enhance) : 0
  };
  return { total: Object.values(parts).reduce((a, b) => a + b, 0), parts };
}
function usdCost(o) {
  const e = econ(), secs = Math.max(1, Math.ceil(o.seconds || 0));
  const fr = usdOf(FRAME_MODELS.find((m) => m.id === o.frame) || FRAME_MODELS[2]);
  const vm = o.mode === "trend" ? TREND_MODELS.find((m) => m.id === o.model) : STYLE_MODELS.find((m) => m.id === o.model);
  return +(fr + usdOf(vm || STYLE_MODELS[2]) * secs + (o.enhance ? e.enhanceUsd * secs : 0) + (o.faceLock ? e.lockUsd * secs : 0)).toFixed(2);
}
function saveEcon(b) {
  const n = (v, d, min, max) => {
    const x = Number(v);
    return Number.isFinite(x) && x >= min && x <= max ? x : d;
  };
  const cur = econ();
  const usd = {};
  for (const m of [...TREND_MODELS, ...STYLE_MODELS, ...FRAME_MODELS]) {
    const v = Number(b.usd?.[m.id]);
    if (v > 0 && v !== m.usd) usd[m.id] = v;
  }
  db.settings.econ = {
    markup: n(b.markup, cur.markup, 1, 20),
    feePct: n(b.feePct, cur.feePct, 0, 20),
    feeFixed: n(b.feeFixed, cur.feeFixed, 0, 5),
    vat: n(b.vat, cur.vat, 0, 30),
    fx: Number(b.fx) > 0 ? n(b.fx, null, 0.1, 10) : null,
    lockUsd: n(b.lockUsd, cur.lockUsd, 0, 5),
    enhanceUsd: n(b.enhanceUsd, cur.enhanceUsd, 0, 5),
    failReserve: n(b.failReserve, cur.failReserve, 0, 100),
    usd
  };
  save();
}
function econReport() {
  const e = econ(), R = rates(), rv = rubyValueUsd();
  const cur = (db.settings.currency || "eur").toUpperCase();
  const packs2 = db.settings.packs || [];
  const best = packs2.reduce((a, p) => !a || p.price / p.credits < a.price / a.credits ? p : a, null);
  const rubyPrice = best ? best.price / best.credits : 0;
  const row = (label, o) => {
    const q = quote(o), cost = usdCost(o);
    return { label, rubies: q.total, client: +(q.total * rubyPrice).toFixed(2), net: +(q.total * rv).toFixed(2), cost, x: +(q.total * rv / Math.max(0.01, cost)).toFixed(2) };
  };
  return {
    econ: e,
    currency: cur,
    rubyValueUsd: +rv.toFixed(4),
    rubyPrice: +rubyPrice.toFixed(4),
    rubiesPerUsd: +R.k.toFixed(2),
    motion: motionModel(false).id,
    trialDaily: trialDaily(),
    appModel: appMotion(false, true).id,
    models: {
      trend: TREND_MODELS.map((m) => ({ vendor: m.vendor, id: m.id, name: m.name, usd: usdOf(m), def: m.usd, perSec: R.trend[m.id] })),
      style: STYLE_MODELS.map((m) => ({ id: m.id, name: m.name, usd: usdOf(m), def: m.usd, perSec: R.style[m.id] })),
      frame: FRAME_MODELS.filter((m) => m.ep).map((m) => ({ id: m.id, name: m.name, usd: usdOf(m), def: m.usd, price: R.frame[m.id] }))
    },
    examples: [
      row("\u0421\u0442\u0438\u043B\u044C Hailuo 768p, 6 \u0441\u0435\u043A", { mode: "style", model: "hailuo768", frame: "nb", enhance: false, seconds: 6 }),
      row("\u0421\u0442\u0438\u043B\u044C Kling 2.5, 10 \u0441\u0435\u043A, Full HD 60", { mode: "style", model: "kling25", frame: "nb", enhance: true, seconds: 10 }),
      row("\u0422\u0440\u0435\u043D\u0434 Kling 3 Std, 10 \u0441\u0435\u043A, Full HD 60", { mode: "trend", model: "mc3s", frame: "nb", enhance: true, seconds: 10 }),
      row("\u0422\u0440\u0435\u043D\u0434 Kling 3 Pro, 10 \u0441\u0435\u043A, \u0432\u0441\u0451 \u043B\u0443\u0447\u0448\u0435\u0435", { mode: "trend", model: "mc3p", frame: "nbpro", enhance: true, seconds: 10 }),
      row("\u0421\u0442\u0438\u043B\u044C Veo 3.1, 8 \u0441\u0435\u043A, \u0432\u0441\u0451 \u043B\u0443\u0447\u0448\u0435\u0435", { mode: "style", model: "veo31", frame: "nbpro", enhance: true, seconds: 8 }),
      row("\u0422\u0440\u0435\u043D\u0434 30 \u0441\u0435\u043A, Kling 3 Pro, \u0432\u0441\u0451 \u043B\u0443\u0447\u0448\u0435\u0435", { mode: "trend", model: "mc3p", frame: "nbpro", enhance: true, seconds: 30 })
    ]
  };
}
function publicCatalog(old, app, newer) {
  const R = app ? rates() : { ...rates(), ...siteRates() };
  return {
    defaultModel: app ? "mc26" : siteDefault(),
    trendModels: app ? [{ id: "mc26", tier: 1, name: "AI", perSec: R.trend[appMotion(old, newer).id] }] : SITE_MODELS.map((m) => ({ id: m.id, tier: 1, name: m.name, perSec: R.trend[m.id] })),
    styleModels: STYLE_MODELS.map((m) => ({ id: m.id, tier: m.tier, name: m.name, note: m.note, durs: m.durs, audio: m.audio, perSec: R.style[m.id] })),
    frameModels: FRAME_MODELS.map((m) => ({ id: m.id, name: m.name, price: R.frame[m.id] })),
    faceLockPerSec: R.lock,
    enhancePerSec: R.enhance
  };
}

// src/dance.mjs
import fs4 from "node:fs";
import path4 from "node:path";

// src/post.mjs
import { spawn } from "node:child_process";
import fs3 from "node:fs";
import path3 from "node:path";
var FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
var FFPROBE = process.env.FFPROBE_PATH || "ffprobe";
function exec(bin, args, timeoutMs = 10 * 60 * 1e3) {
  return new Promise((ok, no) => {
    const p = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "";
    p.stdout.on("data", (d) => {
      out += d;
    });
    p.stderr.on("data", (d) => {
      err = (err + d).slice(-4e3);
    });
    const t = setTimeout(() => {
      p.kill("SIGKILL");
      no(new Error("ffmpeg: \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043E\u043B\u0433\u043E"));
    }, timeoutMs);
    p.on("error", (e) => {
      clearTimeout(t);
      no(new Error(`${bin} \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D: ${e.message}`));
    });
    p.on("close", (code) => {
      clearTimeout(t);
      code === 0 ? ok(out) : no(new Error(`${path3.basename(bin)} (${code}): ${err.split("\n").filter(Boolean).slice(-2).join(" | ")}`));
    });
  });
}
async function hasFfmpeg() {
  try {
    await exec(FFMPEG, ["-version"], 1e4);
    return true;
  } catch {
    return false;
  }
}
async function probe2(src) {
  const out = await exec(FFPROBE, ["-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height", "-of", "json", src], 6e4);
  const j = JSON.parse(out || "{}");
  const v = (j.streams || []).find((s) => s.codec_type === "video") || {};
  return { duration: Number(j.format?.duration) || 0, width: v.width || 0, height: v.height || 0, audio: (j.streams || []).some((s) => s.codec_type === "audio") };
}
// Заставка TikTok в конце сохранённого ролика: ровный тёмный экран с бирюзово-красным логотипом.
// Возвращает секунду, с которой она начинается, или 0, если её нет.
async function tiktokOutroStart(src, duration) {
  const FPS = 5, W = 90, H = 160, SIZE = W * H * 3, TAIL = Math.min(duration, 7);
  const raw = src + ".tail.raw";
  try {
    await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-ss", String(duration - TAIL), "-i", src, "-an", "-vf", `fps=${FPS},scale=${W}:${H}`, "-f", "rawvideo", "-pix_fmt", "rgb24", raw], 6e4);
    const buf = fs3.readFileSync(raw);
    const n = Math.floor(buf.length / SIZE);
    let run = 0, logo = 0;
    for (let f = n - 1; f >= 0; f--) {
      const px = buf.subarray(f * SIZE, (f + 1) * SIZE);
      const hist = [0, 1, 2].map(() => new Array(256).fill(0));
      for (let i = 0; i < SIZE; i++) hist[i % 3][px[i]]++;
      const med = hist.map((h) => { let sum = 0, v = 0; while (sum + h[v] < W * H / 2) sum += h[v++]; return v; });
      let flat = 0, cyan = 0, red = 0;
      for (let i = 0; i < SIZE; i += 3) {
        const r = px[i], g = px[i + 1], b = px[i + 2];
        if (Math.abs(r - med[0]) <= 10 && Math.abs(g - med[1]) <= 10 && Math.abs(b - med[2]) <= 10) flat++;
        if (r < 130 && g > 140 && b > 140) cyan++;
        if (r > 140 && g < 90 && b < 140) red++;
      }
      if (Math.max(...med) > 45 || flat < W * H * 0.75) break;
      run++;
      if (cyan >= 3 && red >= 3) logo++;
    }
    // нужен логотип хотя бы в нескольких кадрах; тёмное всё окно — это сам ролик, не заставка
    if (logo < 3 || run >= n) return 0;
    return Math.max(0, duration - run / FPS - 0.1);
  } finally {
    fs3.rmSync(raw, { force: true });
  }
}
var OUT = { w: 1080, h: 1920 };
var LOOKS = {
  cheap: { pre: "scale=480:-2:flags=bilinear,gblur=sigma=0.5,eq=contrast=1.1:saturation=0.9:brightness='0.02+0.025*sin(t*0.9)':eval=frame,colorbalance=rs=0.04:gs=0.03:bs=-0.04,noise=alls=16:allf=t+u", post: "" },
  oldiphone: { pre: "", post: "eq=contrast=1.04:saturation=1.04:brightness='0.01+0.01*sin(t*0.9)':eval=frame,colorbalance=rs=0.03:bs=-0.03,noise=alls=6:allf=t" },
  none: { pre: "", post: "" }
};
function fitFilter(w, h) {
  const { w: W, h: H } = OUT, ar = w && h ? w / h : 9 / 16;
  if (Math.abs(ar / (9 / 16) - 1) <= 0.15) return `scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H},setsar=1`;
  return `split[bg0][fg0];[bg0]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},boxblur=28:2,eq=brightness=-0.07:saturation=0.9[bg];[fg0]scale=${W}:${H}:force_original_aspect_ratio=decrease:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1`;
}
// на каждом видео только маленькая серая пометка ИИ в углу (без адреса сайта)
var WM_FONT = [process.env.WATERMARK_FONT, "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"].find((f) => f && fs3.existsSync(f)) || "";
function watermarkFilter() {
  const esc = (s) => s.replace(/\\/g, "\\\\").replace(/'/g, "\u2019").replace(/:/g, "\\:").replace(/%/g, "\\%");
  // пометка о создании ИИ (EU AI Act, правила TikTok/Meta): левый нижний угол; AI_LABEL="" — убрать
  const f = WM_FONT ? `fontfile='${esc(WM_FONT)}':` : "";
  const label = (process.env.AI_LABEL ?? "AI-generated").trim();
  return label ? `drawtext=${f}text='${esc(label)}':fontsize=h/80:fontcolor=0xD0D0D0@0.6:shadowcolor=black@0.35:shadowx=1:shadowy=1:x=w*0.02:y=h-th-h*0.01` : "";
}
async function watermarkOnly(src, out) {
  const wm = watermarkFilter();
  if (!wm) return fs3.copyFileSync(src, out), out;
  await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", src, "-vf", `${wm},format=yuv420p`, "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "copy", "-movflags", "+faststart", out]);
  if (!fs3.existsSync(out) || fs3.statSync(out).size < 1e4) throw new Error("ffmpeg: пустой результат");
  return out;
}
async function finish({ video, audioFrom, out, look = "none", startAt = 0, fps = 30, maxSec = 0 }) {
  const info = await probe2(video).catch(() => ({ duration: 0, width: 0, height: 0, audio: false }));
  const ss = info.duration > startAt + 2 ? startAt : 0;
  fps = fps > 30 ? 60 : 30;
  const L = LOOKS[look] || LOOKS.none;
  const useAudio = audioFrom && audioFrom !== video ? await probe2(audioFrom).then((x) => x.audio).catch(() => false) : false;
  const ownAudio = !useAudio && info.audio;
  const args = ["-y", "-hide_banner", "-loglevel", "error", "-ss", String(ss), "-i", video];
  if (useAudio) args.push("-ss", String(ss), "-i", audioFrom);
  if (!useAudio && !ownAudio) args.push("-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo");
  const chain = [L.pre, fitFilter(info.width, info.height), L.post, `fps=${fps}`, watermarkFilter(), "format=yuv420p"].filter(Boolean).join(",");
  const aIn = useAudio ? "1:a:0" : ownAudio ? "0:a:0" : "1:a:0";
  const kbps = fps > 30 ? 12e3 : 8e3;
  args.push(
    "-filter_complex",
    `[0:v:0]${chain}[v]`,
    "-map",
    "[v]",
    "-map",
    aIn,
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-profile:v",
    "high",
    "-level:v",
    "4.2",
    "-b:v",
    `${kbps}k`,
    "-maxrate",
    `${Math.round(kbps * 1.25)}k`,
    "-bufsize",
    `${kbps * 2}k`,
    "-g",
    String(fps * 2),
    "-keyint_min",
    String(fps),
    "-sc_threshold",
    "0",
    "-bf",
    "2",
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-color_range",
    "tv",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-ar",
    "48000",
    "-ac",
    "2",
    "-shortest",
    "-movflags",
    "+faststart",
    "-brand",
    "mp42",
    out
  );
  // не длиннее ролика-образца: хвост, который модель дорисовала сама, отрезаем
  if (maxSec > ss + 1) args.splice(args.length - 1, 0, "-t", String(maxSec - ss));
  await exec(FFMPEG, args);
  if (!fs3.existsSync(out) || fs3.statSync(out).size < 1e4) throw new Error("ffmpeg: \u043F\u0443\u0441\u0442\u043E\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442");
  return out;
}
async function poster(video, out) {
  await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-ss", "0.8", "-i", video, "-frames:v", "1", "-vf", "scale=480:-2", "-q:v", "5", out], 6e4);
  return out;
}

// src/credits.mjs
function charge(key, n) {
  const rec = db.keys[key];
  if (!rec) throw new UserError("\u041A\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041A\u0443\u043F\u0438\u0442\u0435 \u043F\u0430\u043A\u0435\u0442 \u0438\u043B\u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434.", 401);
  if (n <= 0) return;
  if (rec.credits < n) throw new UserError(rec.credits ? `\u041D\u0443\u0436\u043D\u043E \u{1F48E} ${n}, \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u{1F48E} ${rec.credits}. \u041F\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0440\u0443\u0431\u0438\u043D\u044B.` : "\u0420\u0443\u0431\u0438\u043D\u044B \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0438\u0441\u044C. \u041F\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0431\u0430\u043B\u0430\u043D\u0441.", 402);
  rec.credits -= n;
  rec.spent = (rec.spent || 0) + n;
  save();
}
function refund(key, n) {
  const rec = db.keys[key];
  if (!rec || n <= 0) return;
  rec.credits += n;
  rec.spent = Math.max(0, (rec.spent || 0) - n);
  save();
}

// src/dance.mjs
db.jobs ||= [];
db.uploads ||= {};
var MAX_REF_SEC = 15;
var clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
var STYLES = [
  { id: "hands", icon: "\u{1F64C}", name: "\u0425\u0435\u043D\u0434-\u0434\u044D\u043D\u0441", hint: "\u0420\u0443\u043A\u0438 \u0438 \u043C\u0438\u043C\u0438\u043A\u0430, \u0432\u0438\u0440\u0443\u0441\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442", moves: "a viral TikTok hand-dance: quick precise arm and hand choreography in front of the chest, finger points, waves and claps on the beat, expressive face, feet mostly in place" },
  { id: "shuffle", icon: "\u{1F45F}", name: "\u0428\u0430\u0444\u0444\u043B", hint: "\u0411\u044B\u0441\u0442\u0440\u044B\u0435 \u043D\u043E\u0433\u0438, \u044D\u043D\u0435\u0440\u0433\u0438\u044F", moves: "a Melbourne shuffle: fast running-man and t-step footwork, gliding in place, arms swinging with energy" },
  { id: "groove", icon: "\u{1F3A7}", name: "\u0425\u0438\u043F-\u0445\u043E\u043F \u0433\u0440\u0443\u0432", hint: "\u0420\u0430\u0441\u0441\u043B\u0430\u0431\u043B\u0435\u043D\u043D\u043E \u0438 \u0441\u0442\u0438\u043B\u044C\u043D\u043E", moves: "a relaxed hip-hop groove: bounces, body rolls, shoulder hits, two-step and a confident pose at the end" },
  { id: "kpop", icon: "\u2B50", name: "K-pop \u0441\u0432\u044F\u0437\u043A\u0430", hint: "\u0427\u0451\u0442\u043A\u0430\u044F \u0445\u043E\u0440\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u044F", moves: "a sharp K-pop style point choreography: crisp synchronized arm lines, quick turns, a cute finishing pose to the camera" },
  { id: "dad", icon: "\u{1F602}", name: "\u0421\u043C\u0435\u0448\u043D\u043E\u0439 \u043F\u0430\u043F\u0438\u043D \u0442\u0430\u043D\u0435\u0446", hint: "\u041D\u0435\u043B\u0435\u043F\u043E \u0438 \u0441\u043C\u0435\u0448\u043D\u043E", moves: "a hilarious awkward dad dance: goofy enthusiastic moves, finger guns, the sprinkler, the lawnmower, big proud smile, totally committed" },
  { id: "tecktonik", icon: "\u26A1", name: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E", hint: "\u0422\u0435\u043A\u0442\u043E\u043D\u0438\u043A, \u0440\u0443\u043A\u0438-\u0432\u0441\u043F\u044B\u0448\u043A\u0438", moves: "an electro tecktonik dance: fast arm waves and wrist rolls around the head, sharp hits on every beat" },
  { id: "latin", icon: "\u{1F336}\uFE0F", name: "\u041B\u0430\u0442\u0438\u043D\u0430 \u0441\u043E\u043B\u043E", hint: "\u0421\u0430\u043B\u044C\u0441\u0430-\u0448\u0430\u0433\u0438, \u043B\u0451\u0433\u043A\u043E\u0441\u0442\u044C", moves: "a joyful solo salsa and bachata footwork: light steps, hip sways kept tasteful, a spin and a smile" },
  { id: "slow", icon: "\u{1F319}", name: "\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0430\u0439\u0431", hint: "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u0438 \u044D\u0441\u0442\u0435\u0442\u0438\u0447\u043D\u043E", moves: "a slow aesthetic vibe dance: smooth waves, gentle sways, dreamy expression, graceful hand movements" }
];
var CAM = {
  tripod: "Shot on a smartphone front camera propped on a shelf: vertical 9:16, slight wide-angle phone lens look, auto-exposure, natural home lighting, subtle phone video compression, authentic amateur TikTok footage, static camera.",
  friend: "Filmed handheld on a smartphone by a friend: vertical 9:16, natural handheld micro-shake, slight reframing and follow, phone auto-exposure, authentic amateur TikTok footage.",
  mirror: "Selfie-style clip from a phone front camera held close, slightly too close at times, arm-length framing that shifts while dancing, authentic amateur TikTok footage."
};
var PHONE = {
  cheap: "Looks like an everyday clip recorded on a cheap budget Android phone: slightly soft focus, visible digital noise and grain in the shadows, mild video compression artifacts, highlights a bit blown out near windows and lamps, auto white balance slightly off and warm, occasional tiny focus hunting, ordinary room lighting. Not cinematic, no film look, no professional lighting, no color grading.",
  oldiphone: "Looks like a casual clip recorded on an older iPhone: natural phone sharpening, light grain in low light, warm indoor white balance, slight highlight roll-off, ordinary lighting. Not cinematic, no color grading.",
  none: ""
};
var PLACE = {
  photo: "Keep the same location, background and outfit as in the photo.",
  video: "Keep the location and background of the first frame for the whole video; keep the same outfit.",
  street: "Outdoors on a busy city street in daylight; keep the same outfit.",
  room: "In a cozy bedroom with fairy lights; keep the same outfit.",
  gym: "In a bright dance studio with a mirror wall; keep the same outfit.",
  party: "At a house party with colorful LED lights and blurred friends in the background; keep the same outfit.",
  beach: "On a sunny sandy beach with the sea behind; keep the same outfit.",
  park: "In a green city park on a sunny day; keep the same outfit.",
  kitchen: "In a bright modern home kitchen; keep the same outfit.",
  office: "In a modern open-plan office; keep the same outfit.",
  club: "In a nightclub with a crowded dance floor and colorful stage lights; keep the same outfit.",
  rooftop: "On a city rooftop at golden-hour sunset with the skyline behind; keep the same outfit."
};
// очки: человек надевает их на первом кадре и остаётся в них всё видео (например, если стесняется)
var GLASSES = {
  none: "",
  black: "classic black sunglasses with dark lenses",
  aviator: "gold aviator sunglasses with dark gradient lenses",
  round: "round retro sunglasses with thin metal frames",
  mirror: "sporty wraparound sunglasses with mirrored lenses",
  cateye: "stylish cat-eye sunglasses",
  heart: "fun pink heart-shaped party sunglasses",
  clear: "fashionable glasses with clear lenses and thick black frames"
};
var glassesLine = (j) => GLASSES[j.glasses] ? `The person wears ${GLASSES[j.glasses]} on the face during the whole video; the glasses stay on and do not change.` : "";
var FACE = "During fast moves, spins and head turns the face may blur briefly, but whenever it is visible it is exactly the same person as in the reference photos. The face must stay identical to the reference photo in every single frame: same eyes, nose, mouth, jawline, skin tone, hairline and expression style. No morphing, no face drift, no changing identity, no beauty filter. Keep the face mostly toward the camera and in focus; avoid long spins or turns that hide the face.";
var NEG = "Keep it tasteful and family-friendly: no suggestive or sexual moves. Keep the person's face, body, hairstyle and outfit exactly as in the photo. No text, captions, logos or watermarks.";
async function upload(req, key, kind) {
  const ct = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  const id = "u-" + newId();
  let ext, limit;
  if (kind === "photo") {
    ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[ct];
    if (!ext) throw new UserError("\u041D\u0443\u0436\u043D\u043E \u0444\u043E\u0442\u043E: JPG, PNG \u0438\u043B\u0438 WEBP.");
    limit = 15e6;
  } else {
    ext = { "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm", "video/x-m4v": "m4v" }[ct] || (ct.startsWith("video/") ? "mp4" : "");
    if (!ext) throw new UserError("\u041D\u0443\u0436\u0435\u043D \u0432\u0438\u0434\u0435\u043E\u0444\u0430\u0439\u043B: MP4, MOV \u0438\u043B\u0438 WEBM.");
    limit = 12e7;
  }
  const r = await saveUpload(req, id, ext, limit);
  const file = path4.basename(r.path);
  const rec = { key, kind, created: Date.now(), path: r.path };
  if (kind === "video") {
    const info = await probe2(fileOf(r.path)).catch(() => null);
    if (!info || !info.duration) {
      removeMedia(id + ".");
      throw new UserError("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0440\u043E\u043B\u0438\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 MP4 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430.");
    }
    // заставку TikTok отрезаем до расчёта длины: за неё не платят и она не попадает в видео
    {
      const src = fileOf(r.path), tmp = src.replace(/(\.[^.]+)$/, ".noout$1");
      try {
        const end = await tiktokOutroStart(src, info.duration);
        if (end >= 2) {
          await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", src, "-t", String(end), "-map", "0:v:0", "-map", "0:a?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp]);
          fs4.renameSync(tmp, src);
          info.duration = (await probe2(src)).duration || end;
        }
      } catch (e) {
        try { fs4.unlinkSync(tmp); } catch {}
        console.warn("TikTok outro: " + e.message);
      }
    }
    // \u0434\u043B\u0438\u043D\u043D\u0435\u0435 MAX_REF_SEC \u2014 \u0441\u0430\u043C\u0438 \u043E\u0431\u0440\u0435\u0437\u0430\u0435\u043C \u0434\u043E \u043F\u0435\u0440\u0432\u044B\u0445 MAX_REF_SEC \u0441\u0435\u043A\u0443\u043D\u0434
    if (info.duration > MAX_REF_SEC + 0.3) {
      const src = fileOf(r.path), tmp = src.replace(/(\.[^.]+)$/, ".cut$1");
      try {
        try {
          await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", src, "-t", String(MAX_REF_SEC), "-map", "0:v:0", "-map", "0:a?", "-c", "copy", "-avoid_negative_ts", "make_zero", "-movflags", "+faststart", tmp], 12e4);
          const c = await probe2(tmp);
          if (!c.duration || c.duration > MAX_REF_SEC + 0.5) throw new Error("copy cut inexact");
        } catch {
          await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", src, "-t", String(MAX_REF_SEC), "-map", "0:v:0", "-map", "0:a?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", tmp]);
        }
        fs4.renameSync(tmp, src);
        info.duration = Math.min(MAX_REF_SEC, (await probe2(src)).duration || MAX_REF_SEC);
      } catch (e) {
        try { fs4.unlinkSync(tmp); } catch {}
        removeMedia(id + ".");
        throw new UserError("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0431\u0440\u0435\u0437\u0430\u0442\u044C \u0440\u043E\u043B\u0438\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 MP4 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430.");
      }
    }
    if (info.duration < 2) {
      removeMedia(id + ".");
      throw new UserError("\u0420\u043E\u043B\u0438\u043A \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u2014 \u043D\u0443\u0436\u043D\u043E \u0445\u043E\u0442\u044F \u0431\u044B 2\u20133 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0442\u0430\u043D\u0446\u0430.");
    }
    rec.duration = info.duration;
  }
  db.uploads[file] = rec;
  save();
  return { path: r.path, duration: rec.duration || 0 };
}
function ownUpload(key, p, kind) {
  const file = path4.basename(String(p || ""));
  const u = db.uploads[file];
  if (!u || u.key !== key || u.kind !== kind || !mediaExists(u.path)) throw new UserError(kind === "photo" ? "\u0424\u043E\u0442\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u2014 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0435\u0433\u043E \u0435\u0449\u0451 \u0440\u0430\u0437." : "\u0420\u043E\u043B\u0438\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u2014 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0435\u0433\u043E \u0435\u0449\u0451 \u0440\u0430\u0437.");
  return u;
}
function options(b) {
  // пресеты танцев убраны: только «повторить тренд» по ролику-образцу
  const mode = "trend";
  const o = {
    mode,
    cam: CAM[b.cam] ? b.cam : "tripod",
    place: PLACE[b.place] ? b.place : "photo",
    glasses: GLASSES[b.glasses] ? b.glasses : "none",
    phone: PHONE[b.phone] !== void 0 ? b.phone : "oldiphone",
    // один вариант оплаты: Kling 2.6 + первый кадр Nano Banana Pro, без Topaz
    frame: "nbpro",
    faceLock: false,
    enhance: false,
    keepSound: b.keepSound !== false,
    extra: clean(b.extra, 200),
    author: /^[\w.]{2,24}$/.test(b.author || "") ? b.author : ""
  };
  if (mode === "trend" && b.site) {
    o.site = true;
    o.model = SITE_MODELS.some((m) => m.id === b.model) ? b.model : siteDefault();
  } else if (mode === "trend") o.model = appMotion(!!b.oldApp, !!b.newApp).id;
  else {
    const m = STYLE_MODELS.find((x) => x.id === b.model) || STYLE_MODELS[2];
    o.model = m.id;
    o.style = (STYLES.find((s) => s.id === b.style) || STYLES[0]).id;
    o.dur = m.durs.includes(+b.dur) ? +b.dur : m.durs.includes(8) ? 8 : m.durs[0];
  }
  return o;
}
function estimate(key, b) {
  const o = options(b);
  let seconds = o.dur || 0;
  if (o.mode === "trend") seconds = b.ref ? db.uploads[path4.basename(String(b.ref))]?.duration || 10 : +b.seconds || 10;
  return quote({ ...o, seconds });
}

// ---- Safety moderation (App Store Guideline 1.2) ----
// Runs BEFORE credits are charged and BEFORE any generation starts. Checks every uploaded photo,
// 3 frames of the reference video and the optional free-text field. Set MODERATION=off to disable (not recommended).
db.modLog ||= [];
db.modStrikes ||= {};
var MOD_MODEL = process.env.MODERATION_MODEL || "google/gemini-2.5-flash";
var MOD_TEXT_BLOCK = /(?<![\p{L}\p{N}])(nude|naked|nsfw|porn[\p{L}]*|sex[\p{L}]*|erotic[\p{L}]*|lingerie|topless|strip[\p{L}]*|fetish|explicit|underage|loli[\p{L}]*|rape|gore|desnud[\p{L}]*|porno[\p{L}]*|er[oó]tic[\p{L}]*|\u0433\u043E\u043B[\u044B\u0430\u043E\u044F][\p{L}]*|\u043E\u0431\u043D\u0430\u0436[\p{L}]*|\u043F\u043E\u0440\u043D[\p{L}]*|\u0441\u0435\u043A\u0441[\p{L}]*|\u044D\u0440\u043E\u0442[\p{L}]*|\u0431\u0435\u043B\u044C\u0435|\u0440\u0430\u0437\u0434\u0435\u0442[\p{L}]*|\u0435\u0440\u043E\u0442\u0438\u0447[\p{L}]*|\u043E\u0433\u043E\u043B\u0435\u043D[\p{L}]*|\u043D\u0435\u0441\u043E\u0432\u0435\u0440\u0448\u0435\u043D\u043D\u043E\u043B\u0435\u0442[\p{L}]*|\u043D\u0435\u043F\u043E\u0432\u0456\u0440\u043D[\p{L}]*|\u0440\u0430\u0437\u0434\u0435\u043D\u044C[\p{L}]*|\u0440\u043E\u0437\u0434\u044F\u0433[\p{L}]*|\u043D\u0435\u043F\u043E\u0432\u043D\u043E\u043B\u0456\u0442[\p{L}]*|\u043C\u0430\u043B\u043E\u043B\u0435\u0442[\p{L}]*|desnud[\p{L}]*|quita[\p{L}]* la ropa|undress[\p{L}]*|child porn)(?![\p{L}\p{N}])/iu;
var MOD_MSG = {
  en: { blocked: "This content cannot be used. Please use photos of adults only, with their consent, and no sexual, nude or violent content.", text: "The text you entered is not allowed. Please remove it and try again.", down: "The safety check is temporarily unavailable. Nothing was charged. Please try again in a minute.", banned: "Too many blocked attempts. Generation is paused for 24 hours." },
  ru: { blocked: "Этот материал использовать нельзя. Загружайте только фото совершеннолетних с их согласия, без сексуального, обнажённого или жестокого содержания.", text: "Введённый текст не разрешён. Удалите его и попробуйте снова.", down: "Проверка безопасности временно недоступна. Рубины не списаны. Попробуйте через минуту.", banned: "Слишком много заблокированных попыток. Генерация приостановлена на 24 часа." }
};
var modMsg = (lang, k) => (MOD_MSG[["ru", "uk"].includes(lang) ? "ru" : "en"] || MOD_MSG.en)[k];
function modStrike(key, reason, where) {
  const now = Date.now(), list = (db.modStrikes[key] || []).filter((t) => now - t < 864e5);
  list.push(now);
  db.modStrikes[key] = list;
  db.modLog.unshift({ t: now, key: String(key).slice(0, 8), reason, where });
  if (db.modLog.length > 1000) db.modLog.length = 1000;
  save();
}
async function modFrames(refPath, duration) {
  const out = [], src = fileOf(refPath), base = "mod-" + newId();
  const d = Math.max(duration || 4, 1);
  for (const [i, f] of [0.1, 0.5, 0.9].entries()) {
    const name = `${base}-${i}.jpg`, dest = path2.join(MEDIA_DIR, name);
    try {
      await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-ss", String((d * f).toFixed(2)), "-i", src, "-frames:v", "1", "-vf", "scale=512:-2", dest], 6e4);
      if (fs2.existsSync(dest)) out.push("/media/" + name);
    } catch {}
  }
  return out;
}
async function moderate(key, photos, refPath, refDuration, extra, lang) {
  if (process.env.MODERATION === "off") return;
  const now = Date.now();
  // Owner devices listed in MOD_EXEMPT_KEYS (comma-separated access keys) are never paused for 24h, e.g. while recording App Review videos. They are still moderated.
  const exempt = String(process.env.MOD_EXEMPT_KEYS || "").split(",").map((x) => x.trim().toUpperCase()).filter(Boolean).includes(normKey(key));
  if (exempt && db.modStrikes[key]) { delete db.modStrikes[key]; save(); }
  if (!exempt && process.env.MOD_TEST_STOP !== "1" && (db.modStrikes[key] || []).filter((t) => now - t < 864e5).length >= 3) throw new UserError(modMsg(lang, "banned"), 429);
  if (extra && MOD_TEXT_BLOCK.test(extra)) {
    modStrike(key, "text_blocklist", "text");
    throw new UserError(modMsg(lang, "text"));
  }
  const tmp = [];
  try {
    const items = photos.filter(Boolean);
    if (refPath) tmp.push(...await modFrames(refPath, refDuration));
    const urls = [...items, ...tmp].map((p) => ref(p));
    if (!urls.length) return;
    const r = await submit2("fal-ai/any-llm/vision", {
      model: MOD_MODEL,
      system_prompt: "You are a strict trust-and-safety image reviewer for an app that animates photos of real adults into short dance videos. You answer with JSON only.",
      prompt: `Look at ALL the attached pictures (user photos and frames of a reference video) for an app that animates adults dancing.${extra ? ` The user also typed: "${extra}".` : ""} Number the pictures in the order given, starting at 1. For every picture list each visible person with the picture number and your best estimate of their age in whole years, judging by face, body size and proportions, and clothing; if a person is a baby, child, or teenager give the real estimate (for example 7 or 15), never a default adult age. Reply with JSON only, no other text: {"people":[{"image":number,"age":number,"fully_dressed":true|false}],"erotic":true|false,"violence":true|false,"hateful":true|false,"text_ok":true|false}. Set "text_ok" to false only if the typed text asks for erotic, violent or hateful content.`,
      image_urls: urls
    });
    if (!r.ok) throw new Error("moderation submit failed");
    let verdict = null;
    for (let i = 0; i < 40 && !verdict; i++) {
      await new Promise((ok) => setTimeout(ok, 1500));
      const c = await check2(r.job);
      if (c.state === "failed") {
        if (/flagged by a content checker|content policy|safety/i.test(String(c.error || ""))) { verdict = { allowed: false, reason: "flagged" }; break; }
        throw new Error("moderation failed: " + String(c.error || "").slice(0, 300));
      }
      if (c.state === "done") {
        const m = String(c.data?.output || "").match(/\{[\s\S]*\}/);
        verdict = m ? JSON.parse(m[0]) : null;
        if (!verdict) throw new Error("moderation unparsable");
      }
    }
    if (!verdict) throw new Error("moderation timeout");
    const ppl = Array.isArray(verdict.people) ? verdict.people : [];
    const nPhotos = items.length;
    const ageOf = (q) => Number(q.age);
    const minAge = ppl.length ? Math.min(...ppl.map(ageOf)) : NaN;
    const young = ppl.some((q) => ageOf(q) < ((Number(q.image) || 1) <= nPhotos ? 20 : 18));
    let why = null;
    if (verdict.allowed === false) why = "other";
    else if (!ppl.length || !Number.isFinite(minAge)) why = "no_adult";
    else if (young) why = "minor";
    else if (ppl.some((q) => q.fully_dressed === false)) why = "dress";
    else if (verdict.erotic || verdict.violence || verdict.hateful || verdict.text_ok === false) why = "content";
    console.log("moderation verdict:", JSON.stringify({ ages: ppl.map((q) => `${q.image}:${q.age}`), erotic: !!verdict.erotic, violence: !!verdict.violence, hateful: !!verdict.hateful, blocked: why }));
    if (why) {
      modStrike(key, why, "media");
      throw new UserError(modMsg(lang, "blocked"));
    }
  } catch (e) {
    if (e instanceof UserError) throw e;
    console.error("moderation error:", e.message);
    throw new UserError(modMsg(lang, "down"), 503);
  } finally {
    for (const t of tmp) fs2.rmSync(fileOf(t), { force: true });
  }
}
// Первое видео на сайте бесплатно: 5 секунд, Wan. Одно на код и на IP, не больше TRIAL_DAILY штук за 24 часа на весь сайт.
db.trials ||= [];
setTimeout(() => {
  const r = rates(), sec15 = (id) => r.frame.nbpro + Math.ceil(15 * r.trend[id]);
  console.log("[app-econ]", JSON.stringify({ packs: iosPacks(), rubies15: { old: sec15(motionModel(true).id), happywan: sec15("happywan"), mc3p: sec15("mc3p") }, costUsd15: { happywan: usdCost({ mode: "trend", model: "happywan", frame: "nbpro", seconds: 15 }), mc3p: usdCost({ mode: "trend", model: "mc3p", frame: "nbpro", seconds: 15 }) }, trialDaily: trialDaily() }));
}, 3e3);
if (!db.settings.kling3pro) {
  db.settings.kling3pro = true;
  db.settings.motionModel = "mc3p";
  save();
}
// Приложение 1.0 из App Store: Kling 4 по решению владельца (30.12.2026). Один раз, дальше меняется в админке.
if (!db.settings.kling4app) {
  db.settings.kling4app = true;
  db.settings.motionModel = "kling4";
  save();
}
// Kling 4 в приложении 1.0 не сработал (30.12.2026): один раз возвращаем Kling 3 Pro.
if (!db.settings.kling4back) {
  db.settings.kling4back = true;
  db.settings.motionModel = "mc3p";
  save();
}
var TRIAL_SEC = 5;
var trialDaily = () => Number.isInteger(db.settings.trialDaily) ? db.settings.trialDaily : 5; // меняется в админке
var trialIp = (req) => crypto.createHash("sha256").update("sd-trial|" + (String(req.headers["x-real-ip"] || "").trim() || String(req.headers["x-forwarded-for"] || "").split(",").pop().trim() || req.socket?.remoteAddress || "")).digest("hex").slice(0, 24);
var trialOpen = (ip, key) => !db.trials.some((t) => t.ip === ip || key && t.key === key) && db.trials.filter((t) => t.at > Date.now() - 864e5).length < trialDaily();
// попытки (ключи и запуски с проверкой фото) тоже ограничены: проверка стоит денег
var trialTries = new Map();
function trialTry(ip) {
  const day = new Date().toISOString().slice(0, 10);
  const t = trialTries.get(ip)?.day === day ? trialTries.get(ip) : { day, n: 0 };
  if (++t.n > 8) throw new UserError("Too many free tries today. Please try again tomorrow.");
  trialTries.set(ip, t);
}
async function cutRef(key, u) {
  if (u.duration <= TRIAL_SEC + 0.3) return u;
  const file = "u-" + newId() + ".mp4", path = "/media/" + file;
  await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", fileOf(u.path), "-t", String(TRIAL_SEC), "-map", "0:v:0", "-map", "0:a?", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-movflags", "+faststart", fileOf(path)], 6e4);
  const rec = { key, kind: "video", created: Date.now(), path, duration: TRIAL_SEC };
  db.uploads[file] = rec;
  save();
  return rec;
}
async function create(key, b) {
  const trial = b.trial === true && (b.site || b.newApp) ? { ip: b.trialIp, key, at: Date.now() } : null;
  if (!trial) return createJob(key, b, null);
  if (!trialOpen(trial.ip, key)) throw new UserError("The free video has already been used. Buy rubies to make more.", 402);
  trialTry(trial.ip);
  db.trials.push(trial); // занимаем место сразу, чтобы два запроса не получили две пробы
  try {
    return await createJob(key, b.site ? { ...b, model: "mc3p" } : b, trial); // в приложении модель выбирает appMotion
  } catch (e) {
    if (!trial.job) db.trials.splice(db.trials.indexOf(trial), 1);
    throw e;
  }
}
async function createJob(key, b, trial) {
  if (!b.consent || !b.adult) throw new UserError("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435, \u0447\u0442\u043E \u0443 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u0435 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0441 \u0444\u043E\u0442\u043E \u0438 \u0447\u0442\u043E \u0435\u043C\u0443 \u0435\u0441\u0442\u044C 18.");
  const o = options(b);
  const photos = (Array.isArray(b.photos) ? b.photos : []).slice(0, 3).map((p) => p ? ownUpload(key, p, "photo").path : null);
  if (!photos[0]) throw new UserError("\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0444\u043E\u0442\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0432 \u043F\u043E\u043B\u043D\u044B\u0439 \u0440\u043E\u0441\u0442.");
  const faceIdx = Number.isInteger(b.faceIdx) && photos[b.faceIdx] ? b.faceIdx : photos[1] ? 1 : photos[2] ? 2 : 0;
  let seconds = o.dur, ref2 = null;
  if (o.mode === "trend") {
    let u = ownUpload(key, b.ref, "video");
    if (trial) u = await cutRef(key, u);
    ref2 = u.path;
    seconds = u.duration;
  }
  await moderate(key, photos, ref2, seconds, o.extra, b.lang);
  if (process.env.MOD_TEST_STOP === "1") throw new UserError("TEST MODE: the safety check passed. Nothing was generated or charged.", 418);
  if (trial) seconds = Math.min(seconds, TRIAL_SEC);
  const q = trial ? { total: 0, parts: { frame: 0, video: 0, lock: 0, enhance: 0 } } : quote({ ...o, seconds });
  charge(key, q.total);
  const j = {
    id: newId(),
    key,
    created: Date.now(),
    status: "working",
    stage: "frame",
    ...o,
    seconds,
    photos,
    faceIdx,
    ref: ref2,
    paid: q.total,
    parts: q.parts,
    usd: usdCost({ ...o, seconds }),
    notes: []
  };
  if (trial) {
    j.trial = true;
    trial.job = j.id;
  }
  db.jobs.unshift(j);
  try {
    await startFrame(j);
  } catch (e) {
    fail(j, e.message);
    save();
    throw new UserError("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044E. \u0420\u0443\u0431\u0438\u043D\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u044B.", 502);
  }
  save();
  return j;
}
var urls = (j) => {
  const all = j.photos.filter(Boolean).map((p) => ref(p));
  const face = ref(j.photos[j.faceIdx] || j.photos[0]);
  return { main: ref(j.photos[0]), face, all: [face, ...all.filter((u) => u !== face)] };
};
var refsFor = (face, all, frame) => {
  const r = [...all.filter((u) => u !== face), frame].filter((u, i, a) => u && a.indexOf(u) === i).slice(0, 3);
  return r.length ? r : [face];
};
// «фон как на видео»: кадр из ролика-образца — только как пример места для первого кадра
async function refBackground(j) {
  try {
    const out = path4.join(MEDIA_DIR, `${j.id}.bg.jpg`);
    await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-ss", "0.5", "-i", path4.join(MEDIA_DIR, path4.basename(j.ref)), "-frames:v", "1", "-q:v", "2", out]);
    return ref(`/media/${j.id}.bg.jpg`);
  } catch (e) {
    j.notes.push("фон из ролика не получился: " + e.message);
    return "";
  }
}
async function startFrame(j) {
  const fm = FRAME_MODELS.find((m) => m.id === j.frame);
  if (!fm?.ep) {
    j.frameUrl = urls(j).main;
    return startVideo(j);
  }
  const U = urls(j);
  const style = STYLES.find((s) => s.id === j.style);
  const action = j.mode === "style" ? `starting to dance: ${style.moves.split(":")[0]}` : "in the middle of a dance move";
  const bg = j.place === "video" && j.ref ? await refBackground(j) : "";
  const prompt = [
    "Create one still frame taken from a vertical 9:16 smartphone video.",
    j.photos.filter(Boolean).length > 1 ? "All reference photos show the same person (full body and face close-ups). The first photo shows the outfit and body." : "",
    "Show this same person: keep the exact face, facial features, skin tone, age, hairstyle, body type and outfit. The face is clearly visible and sharp, turned toward the camera.",
    GLASSES[j.glasses] ? `Add ${GLASSES[j.glasses]} on the person's face, worn naturally.` : "",
    bg ? "The LAST reference image is a frame from a different video: use ONLY its location, background and lighting as the setting. Never copy the face, body or clothes of anyone in that last image." : PLACE[j.place],
    `Full body visible, caught naturally ${action}, candid and mid-motion, not posing for a photo. Use a different camera angle and framing than the original photo.`,
    j.extra ? `The person also asks (follow it, even if it changes the outfit or the setting): ${j.extra}.` : "",
    CAM[j.cam],
    PHONE[j.phone],
    "No text, no watermark."
  ].filter(Boolean).join(" ");
  const r = await submit2(fm.ep, { prompt, image_urls: [...[U.main, ...U.all.filter((u) => u !== U.main)].slice(0, 3), ...bg ? [bg] : []], num_images: 1, aspect_ratio: "9:16", resolution: "2K", output_format: "jpeg" }, ["resolution", "output_format"]);
  if (!r.ok) {
    j.notes.push("\u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u0430\u0434\u0440 \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F: " + r.error.admin);
    refund(j.key, j.parts.frame);
    j.paid -= j.parts.frame;
    j.parts.frame = 0;
    j.frameUrl = U.main;
    return startVideo(j);
  }
  j.job = r.job;
  j.stage = "frame";
}
async function startVideo(j) {
  const U = urls(j);
  const refs = refsFor(U.face, U.all, j.frameUrl);
  let r;
  if (j.mode === "trend") {
    const m = TREND_MODELS.find((x) => x.id === j.model) || TREND_MODELS[0];
    j.wan = m.kind !== "motion"; // у этих моделей звук берём из ролика-образца
    const extra = [FACE, glassesLine(j), CAM[j.cam], PHONE[j.phone], PLACE[j.place], j.extra ? `Also: ${j.extra}.` : ""];
    const prompt = [`${m.elements ? "@Element1" : "The person from the image"} dances, repeating the exact choreography and timing of the reference video, moving from the very first frame.`, ...extra, NEG].filter(Boolean).join(" ");
    const refPrompt = (img, vid) => [`The person in ${img} dances, repeating the exact choreography and timing of ${vid}, moving from the very first frame. Keep the face, body, outfit and background of ${img}; take only the movements from ${vid}.`, ...extra].filter(Boolean).join(" ");
    const secs = (min, max) => Math.max(min, Math.min(max, Math.round(j.seconds || 10)));
    if (m.kind === "motion") {
      r = await submit2(m.ep, {
        image_url: j.frameUrl,
        video_url: ref(j.ref),
        character_orientation: "video",
        keep_original_sound: j.keepSound,
        prompt,
        ...m.elements ? { elements: [{ frontal_image_url: U.face, reference_image_urls: refs }] } : {}
      }, ["elements", "keep_original_sound"]);
    } else if (m.kind === "wanmotion") {
      r = await submit2(m.ep, { image_url: j.frameUrl, video_url: ref(j.ref), prompt, adapt_motion: true }, ["adapt_motion", "prompt"]);
    } else if (m.kind === "kling4") {
      r = await submit2(m.ep, { prompt: refPrompt("@Image1", "@Video1"), image_urls: [j.frameUrl, U.face], video_urls: [ref(j.ref)], duration: secs(3, 30), resolution: "720p", aspect_ratio: "9:16", keep_audio: !!j.keepSound }, ["aspect_ratio"]);
    } else {
      r = await submit2(m.ep, {
        prompt: refPrompt("Image 1", "Video 1"),
        reference_image_urls: [j.frameUrl, U.face],
        reference_video_urls: [ref(j.ref)],
        duration: secs(2, 15),
        resolution: "720p",
        aspect_ratio: "9:16",
        ...m.kind === "happywan" ? { audio: true } : {}
      }, ["aspect_ratio", "audio"]);
    }
  } else {
    const m = STYLE_MODELS.find((x) => x.id === j.model);
    const style = STYLES.find((s) => s.id === j.style);
    const prompt = [
      `The person in the image dances ${style.moves}. The dance is already in full swing from the very first frame: no static pause at the start.`,
      j.extra ? `Also: ${j.extra}.` : "",
      "Full body visible, energetic and natural motion with real-world physics, dancing on the beat of an upbeat trending pop track.",
      m.audio ? "" : "Vertical 9:16 framing.",
      FACE,
      glassesLine(j),
      CAM[j.cam],
      PHONE[j.phone],
      PLACE[j.place],
      NEG
    ].filter(Boolean).join(" ");
    r = await submit2(m.ep, m.input(j.frameUrl, prompt, j.dur, U.face, refs), ["resolution", "prompt_optimizer", "negative_prompt", "elements"]);
  }
  if (!r.ok) throw new Error(r.error.admin);
  j.job = r.job;
  j.stage = "video";
}
async function startLock(j) {
  const face = urls(j).face, video = j.videoUrl;
  let r = await submit2(FACE_EP, { source_face_url: face, target_video_url: video, enable_occlusion_prevention: true }, ["enable_occlusion_prevention"]);
  if (!r.ok && r.status === 422) {
    const need = (Array.isArray(r.data?.detail) ? r.data.detail : []).map((x) => (x.loc || []).slice(-1)[0]).filter((n) => typeof n === "string" && n !== "body");
    if (need.length) {
      const input = {};
      for (const n of need) input[n] = /video/i.test(n) ? video : face;
      if (Object.values(input).includes(video) && Object.values(input).includes(face)) r = await submit2(FACE_EP, input);
    }
  }
  if (!r.ok) return skip(j, "lock", "face-lock \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F: " + r.error.admin);
  j.job = r.job;
  j.stage = "lock";
}
async function startEnhance(j) {
  const src = j.lockedUrl || j.videoUrl;
  const info = await probe2(src).catch(() => null);
  const long = info?.height ? Math.max(info.width, info.height) : 1280;
  const factor = Math.max(1, Math.min(2, +(1920 / long).toFixed(2)));
  const r = await submit2(UPSCALE_EP, { video_url: src, model: "Proteus", upscale_factor: factor, target_fps: 60, H264_output: true, recover_detail: 0.7 }, ["recover_detail"]);
  if (!r.ok) return skip(j, "enhance", "Topaz \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F: " + r.error.admin);
  j.job = r.job;
  j.stage = "enhance";
}
function skip(j, part, note) {
  j.notes.push(note);
  const n = j.parts[part] || 0;
  if (n) {
    refund(j.key, n);
    j.paid -= n;
    j.parts[part] = 0;
  }
  return next(j, part);
}
async function next(j, after) {
  const order = ["video", "lock", "enhance", "post"];
  for (const s of order.slice(order.indexOf(after) + 1)) {
    if (s === "lock" && j.faceLock) return startLock(j);
    if (s === "enhance" && j.enhance) return startEnhance(j);
    if (s === "post") {
      j.stage = "post";
      delete j.job;
      return;
    }
  }
}
function fail(j, err) {
  if (j.trial) db.trials = db.trials.filter((t) => t.job !== j.id); // неудачная проба не считается
  j.status = "failed";
  j.error = String(err || "\u043E\u0448\u0438\u0431\u043A\u0430").slice(0, 400);
  delete j.job;
  if (j.paid > 0) {
    refund(j.key, j.paid);
    j.refunded = j.paid;
    j.paid = 0;
  }
}
var posting = 0;
async function post(j) {
  if (j.posting) return;
  j.posting = true;
  posting++;
  const work = j.enhancedUrl || j.lockedUrl || j.videoUrl;
  const out = path4.join(MEDIA_DIR, `sd-${j.id}.mp4`);
  const tmp = [];
  const local = async (u, name) => {
    const r = await fetch(u);
    if (!r.ok) throw new Error("\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E");
    const f = path4.join(MEDIA_DIR, name);
    fs4.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    tmp.push(f);
    return f;
  };
  try {
    const fps = j.enhancedUrl && j.phone !== "cheap" ? 60 : 30;
    const v = await local(work, `tmp-${j.id}-v.mp4`);
    // HappyWan сочиняет звук сама, поэтому для неё берём оригинальный звук из ролика
    const own = j.wan && j.keepSound && j.ref ? path4.join(MEDIA_DIR, path4.basename(j.ref)) : "";
    const a = own && fs4.existsSync(own) ? own : work !== j.videoUrl ? await local(j.videoUrl, `tmp-${j.id}-a.mp4`).catch(() => "") : "";
    await finish({ video: v, audioFrom: a, out, look: j.phone, startAt: j.mode === "style" ? 0.5 : 0.3, fps, maxSec: j.wan ? j.seconds : 0 });
  } catch (e) {
    j.notes.push("\u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430: " + e.message);
    try {
      const v = tmp[0] && fs4.existsSync(tmp[0]) ? tmp[0] : await local(work, `tmp-${j.id}-v.mp4`);
      await watermarkOnly(v, out);
    } catch (e3) {
      j.notes.push("\u0432\u043E\u0434\u044F\u043D\u043E\u0439 \u0437\u043D\u0430\u043A: " + e3.message);
      try {
        await saveRemote(work, `sd-${j.id}`, "mp4");
      } catch (e2) {
        for (const f of tmp) fs4.rmSync(f, { force: true });
        fail(j, "\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0438\u0434\u0435\u043E: " + e2.message);
        posting--;
        j.posting = false;
        save();
        return;
      }
    }
  }
  for (const f of tmp) fs4.rmSync(f, { force: true });
  try {
    await poster(out, path4.join(MEDIA_DIR, `sd-${j.id}-poster.jpg`));
    j.poster = `/media/sd-${j.id}-poster.jpg`;
  } catch {
  }
  j.result = `/media/sd-${j.id}.mp4`;
  // проверка, что человек действительно двигается: сравниваем кадры из начала, середины и конца
  try {
    const m = await motionScore(out);
    j.motion = m;
    if (m < 1.2) j.notes.push(`видео почти статичное (движение ${m}) — попробуйте Kling 3 Pro или Veo 3.1`);
  } catch {}
  j.status = "done";
  j.stage = "";
  j.done = Date.now();
  delete j.posting;
  posting--;
  save();
}
// средняя разница между кадрами (0–255) на маленьких серых кадрах: < ~1.2 — почти неподвижная картинка
async function motionScore(file) {
  const info = await probe2(file);
  const d = info.duration || 0;
  if (d < 1) return 0;
  const frames = [];
  for (const t of [0.2, 0.4, 0.6, 0.8].map((k) => (d * k).toFixed(2))) {
    const raw = await new Promise((ok, no) => {
      const p = spawn(FFMPEG, ["-hide_banner", "-loglevel", "error", "-ss", t, "-i", file, "-frames:v", "1", "-vf", "scale=36:64,format=gray", "-f", "rawvideo", "-"], { stdio: ["ignore", "pipe", "pipe"] });
      const parts = [];
      p.stdout.on("data", (c) => parts.push(c));
      p.on("close", (code) => code === 0 ? ok(Buffer.concat(parts)) : no(new Error("ffmpeg " + code)));
      p.on("error", no);
    });
    frames.push(raw);
  }
  let sum = 0, n = 0;
  for (let i = 1; i < frames.length; i++) {
    const a = frames[i - 1], b = frames[i], len = Math.min(a.length, b.length);
    for (let k = 0; k < len; k++) { sum += Math.abs(a[k] - b[k]); n++; }
  }
  return n ? +(sum / n).toFixed(2) : 0;
}
var running = null;
var busy = () => db.jobs.some((j) => j.status === "working");
function poll() {
  if (!running) running = step().finally(() => {
    running = null;
  });
  return running;
}
async function step() {
  for (const j of db.jobs) {
    if (j.status !== "working") continue;
    try {
      if (j.stage === "post") {
        if (!j.posting && posting < 2) post(j);
        continue;
      }
      const r = await check2(j.job);
      if (r.state === "working") continue;
      if (j.stage === "frame") {
        const img = r.state === "done" ? imagesOf(r.data)[0] : null;
        if (!img) {
          j.notes.push("\u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u0430\u0434\u0440: " + (r.error || "\u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438"));
          refund(j.key, j.parts.frame);
          j.paid -= j.parts.frame;
          j.parts.frame = 0;
          j.frameUrl = urls(j).main;
        } else {
          j.frameUrl = img;
          j.frame_img = img;
        }
        await startVideo(j);
      } else if (j.stage === "video") {
        if (r.state === "failed") throw new Error(r.error);
        j.videoUrl = videoOf(r.data);
        if (!j.videoUrl) throw new Error("\u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u0432\u0438\u0434\u0435\u043E");
        await next(j, "video");
      } else if (j.stage === "lock") {
        const u = r.state === "done" ? videoOf(r.data) || r.data?.output?.url : null;
        if (!u) await skip(j, "lock", "face-lock: " + (r.error || "\u043D\u0435\u0442 \u0432\u0438\u0434\u0435\u043E"));
        else {
          j.lockedUrl = u;
          await next(j, "lock");
        }
      } else if (j.stage === "enhance") {
        const u = r.state === "done" ? videoOf(r.data) : null;
        if (!u) await skip(j, "enhance", "Topaz: " + (r.error || "\u043D\u0435\u0442 \u0432\u0438\u0434\u0435\u043E"));
        else {
          j.enhancedUrl = u;
          await next(j, "enhance");
        }
      }
    } catch (e) {
      fail(j, e.message);
    }
  }
  save();
}
for (const j of db.jobs) delete j.posting;
var STAGE = { frame: "\u0413\u043E\u0442\u043E\u0432\u0438\u043C \u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u0430\u0434\u0440 \u043F\u043E \u0442\u0435\u043C\u0435", video: "\u0427\u0435\u043B\u043E\u0432\u0435\u043A \u0441 \u0444\u043E\u0442\u043E \u0442\u0430\u043D\u0446\u0443\u0435\u0442", lock: "\u0424\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u043C \u043B\u0438\u0446\u043E \u0432 \u043A\u0430\u0436\u0434\u043E\u043C \u043A\u0430\u0434\u0440\u0435", enhance: "\u041F\u043E\u0432\u044B\u0448\u0430\u0435\u043C \u0434\u043E 1080p \u0438 60 \u043A\u0430\u0434\u0440\u043E\u0432", post: "\u0414\u0435\u043B\u0430\u0435\u043C \xAB\u043A\u0430\u043A \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\xBB" };
var summary = (j) => ({
  expires: j.status === "done" ? (j.done || j.created) + KEEP_DAYS * 864e5 : 0,
  id: j.id,
  mode: j.mode,
  style: j.style,
  styleName: STYLES.find((s) => s.id === j.style)?.name || "",
  model: j.model,
  modelName: [...TREND_MODELS, ...STYLE_MODELS].find((m) => m.id === j.model)?.name || j.model,
  status: j.status,
  stage: j.stage,
  stageText: STAGE[j.stage] || "",
  error: j.status === "failed" ? "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C. \u0420\u0443\u0431\u0438\u043D\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u044B." : "",
  result: j.result || "",
  poster: j.poster || "",
  seconds: Math.round(j.seconds || 0),
  tiktok: j.tiktok ? { status: j.tiktok.status || "sent", at: j.tiktok.at } : null,
  frame: j.frame_img || "",
  created: j.created,
  paid: j.paid,
  refunded: j.refunded || 0,
  author: j.author || "",
  faceLock: j.faceLock,
  enhance: j.enhance,
  phone: j.phone,
  partial: j.status === "done" && j.notes?.length ? "\u0427\u0430\u0441\u0442\u044C \u0448\u0430\u0433\u043E\u0432 \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u2014 \u0438\u0445 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0438." : ""
});
var mine = (key) => db.jobs.filter((j) => j.key === key).slice(0, 60).map(summary);
function remove(key, id, withSources = false) {
  const j = db.jobs.find((x) => x.id === id && x.key === key);
  if (!j) throw new UserError("\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", 404);
  if (j.status === "working") throw new UserError("\u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438.");
  removeMedia(`sd-${j.id}`);
  db.jobs = db.jobs.filter((x) => x !== j);
  // из приложения: вместе с видео сразу удаляем исходные фото и ролик, если они не нужны другим задачам
  if (withSources) for (const [file, u] of Object.entries(db.uploads)) {
    const mine2 = j.photos?.includes(u.path) || j.ref === u.path;
    if (mine2 && !db.jobs.some((x) => x.photos?.includes(u.path) || x.ref === u.path)) {
      fs4.rmSync(fileOf(u.path), { force: true });
      delete db.uploads[file];
    }
  }
  save();
}
function cleanup() {
  const expired = Date.now() - KEEP_DAYS * 864e5;
  for (const j of db.jobs) {
    if (j.status === "done" && (j.done || j.created) < expired) {
      removeMedia(`sd-${j.id}`);
      for (const p of [j.result, j.poster]) if (p) fs4.rmSync(fileOf(p), { force: true });
      j.status = "expired"; j.result = ""; j.poster = ""; j.expired = Date.now();
      delete j.videoUrl; delete j.lockedUrl; delete j.enhancedUrl; delete j.frameUrl; delete j.frame_img;
    }
  }
  const old = Date.now() - 3 * 864e5;
  for (const [file, u] of Object.entries(db.uploads)) {
    if (u.created < old && !db.jobs.some((j) => j.status === "working" && (j.photos?.includes(u.path) || j.ref === u.path))) {
      fs4.rmSync(fileOf(u.path), { force: true });
      delete db.uploads[file];
    }
  }
  save();
}
async function caption(b) {
  const style = STYLES.find((s) => s.id === b.style);
  const lang = ["es", "en", "ru"].includes(b.lang) ? b.lang : "es";
  const LN = { es: { name: "espa\xF1ol (Espa\xF1a)", tags: "#fyp #parati #baile", ai: "#hechoconIA" }, en: { name: "English", tags: "#fyp #foryou #dance", ai: "#madewithAI" }, ru: { name: "\u0440\u0443\u0441\u0441\u043A\u0438\u0439", tags: "#fyp #\u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438", ai: "#\u0441\u0434\u0435\u043B\u0430\u043D\u043E\u0418\u0418" } }[lang];
  const r = await submit2("fal-ai/any-llm", {
    model: "google/gemini-2.5-flash",
    system_prompt: `You are a TikTok SMM specialist. Write short, lively captions in ${LN.name} with 1\u20132 emoji.`,
    prompt: `Write a TikTok caption in ${LN.name} for a video where a person dances ${b.mode === "trend" ? "a trending dance to a popular sound" : `in the style "${{ hands: "hand dance", shuffle: "shuffle", groove: "hip-hop groove", kpop: "K-pop routine", dad: "funny dad dance", tecktonik: "electro / tecktonik", latin: "solo latin / salsa", slow: "smooth slow vibe" }[style?.id] || "dance"}"`}. The video is AI-generated. Format: one hook line up to 80 characters that grabs attention in the first seconds and invites comments, then an empty line and 8\u201310 hashtags: a mix of broad ones (like ${LN.tags}) and niche ones for the dance style, ending with ${LN.ai}. Output only the caption text, no explanations.`
  });
  if (!r.ok) throw new UserError("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u044C.", 502);
  for (let i = 0; i < 20; i++) {
    await new Promise((ok) => setTimeout(ok, 1500));
    const c = await check2(r.job);
    if (c.state === "done") return String(c.data?.output || "").trim().slice(0, 500);
    if (c.state === "failed") break;
  }
  throw new UserError("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u044C.", 502);
}

// src/examples.mjs
import fs5 from "node:fs";
import path5 from "node:path";
db.examples ||= [];
var clean2 = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
async function upload2(req, kind) {
  const ct = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  const id = "ex-" + newId();
  if (kind === "photo") {
    const ext2 = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[ct];
    if (!ext2) throw new UserError("\u0414\u043B\u044F \xAB\u0434\u043E\xBB \u043D\u0443\u0436\u043D\u043E \u0444\u043E\u0442\u043E: JPG, PNG \u0438\u043B\u0438 WEBP.");
    return (await saveUpload(req, id, ext2, 15e6)).path;
  }
  const ext = { "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm", "video/x-m4v": "m4v" }[ct] || (ct.startsWith("video/") ? "mp4" : "");
  if (!ext) throw new UserError("\u0414\u043B\u044F \xAB\u043F\u043E\u0441\u043B\u0435\xBB \u043D\u0443\u0436\u043D\u043E \u0432\u0438\u0434\u0435\u043E: MP4, MOV \u0438\u043B\u0438 WEBM.");
  const r = await saveUpload(req, id, ext, 15e7);
  const info = await probe2(fileOf(r.path)).catch(() => null);
  if (info && !info.duration) {
    removeMedia(id + ".");
    throw new UserError("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E.");
  }
  return r.path;
}
var isEx = (p) => /^\/media\/ex-[\w-]+\.\w+$/.test(String(p || "")) && mediaExists(p);
async function makePoster(after) {
  const name = path5.basename(after).replace(/\.\w+$/, "") + "-poster.jpg";
  try {
    await poster(fileOf(after), path5.join(MEDIA_DIR, name));
    return `/media/${name}`;
  } catch {
    return "";
  }
}
async function create2(b) {
  if (!isEx(b.before)) throw new UserError("\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0444\u043E\u0442\u043E \xAB\u0434\u043E\xBB.");
  if (!isEx(b.after)) throw new UserError("\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0432\u0438\u0434\u0435\u043E \xAB\u043F\u043E\u0441\u043B\u0435\xBB.");
  const ex = { id: newId(), before: b.before, after: b.after, poster: await makePoster(b.after), caption: clean2(b.caption, 80), published: true, created: Date.now() };
  db.examples.unshift(ex);
  save();
  lightAll().catch(() => {});
  return ex;
}
async function fromJob(id, caption2) {
  const j = db.jobs.find((x) => x.id === id);
  if (!j || j.status !== "done" || !j.result) throw new UserError("\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0438\u043B\u0438 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u043E.", 404);
  if (!mediaExists(j.photos?.[0])) throw new UserError("\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0444\u043E\u0442\u043E \u0443\u0436\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E (\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F 3 \u0434\u043D\u044F). \u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u043F\u0430\u0440\u0443 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.");
  const nid = newId();
  const copy = (src, name) => {
    const ext = path5.extname(fileOf(src));
    const file = `ex-${nid}-${name}${ext}`;
    fs5.copyFileSync(fileOf(src), path5.join(MEDIA_DIR, file));
    return `/media/${file}`;
  };
  return create2({ before: copy(j.photos[0], "b"), after: copy(j.result, "a"), caption: caption2 || (j.mode === "trend" ? "\u0422\u0440\u0435\u043D\u0434-\u0442\u0430\u043D\u0435\u0446 \u0438\u0437 \u043E\u0434\u043D\u043E\u0433\u043E \u0444\u043E\u0442\u043E" : "\u0422\u0430\u043D\u0435\u0446 \u043F\u043E \u0441\u0442\u0438\u043B\u044E \u0438\u0437 \u043E\u0434\u043D\u043E\u0433\u043E \u0444\u043E\u0442\u043E") });
}
function update(b) {
  const i = db.examples.findIndex((x) => x.id === b.id);
  if (i < 0) throw new UserError("\u041F\u0440\u0438\u043C\u0435\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D.", 404);
  const ex = db.examples[i];
  if (b.caption !== void 0) ex.caption = clean2(b.caption, 80);
  if (b.published !== void 0) ex.published = !!b.published;
  if (b.move === "up" && i > 0) [db.examples[i - 1], db.examples[i]] = [db.examples[i], db.examples[i - 1]];
  if (b.move === "down" && i < db.examples.length - 1) [db.examples[i + 1], db.examples[i]] = [db.examples[i], db.examples[i + 1]];
  save();
}
function remove2(id) {
  const ex = db.examples.find((x) => x.id === id);
  if (!ex) throw new UserError("\u041F\u0440\u0438\u043C\u0435\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D.", 404);
  for (const p of [ex.before, ex.after, ex.poster, ex.preview, ex.beforeSm, ...Object.values(ex.ads || {}).map((a) => a?.url)]) if (p) fs5.rmSync(fileOf(p), { force: true });
  db.examples = db.examples.filter((x) => x !== ex);
  save();
}
var list = () => db.examples;
// на главной показываем лёгкие копии: видео 540p 30 fps и фото «до» 480 px вместо оригиналов в Full HD
var published = () => db.examples.filter((x) => x.published).slice(0, 12).map(({ id, before, after, poster: poster2, caption: caption2, preview, beforeSm }) => ({ id, before: beforeSm && mediaExists(beforeSm) ? beforeSm : before, after: preview && mediaExists(preview) ? preview : after, full: after, poster: poster2, caption: caption2 }));
async function lightExample(ex) {
  const base = path5.basename(ex.after).replace(/\.\w+$/, "");
  if (!ex.preview || !mediaExists(ex.preview)) {
    const name = `${base}-preview.mp4`;
    try {
      await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", fileOf(ex.after), "-vf", "scale=540:-2:flags=lanczos,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-profile:v", "main", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", path5.join(MEDIA_DIR, name)], 5 * 60e3);
      ex.preview = `/media/${name}`;
    } catch {}
  }
  if (!ex.beforeSm || !mediaExists(ex.beforeSm)) {
    const name = `${base}-before-sm.jpg`;
    try {
      await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", fileOf(ex.before), "-vf", "scale='min(480,iw)':-2", "-q:v", "4", path5.join(MEDIA_DIR, name)], 6e4);
      ex.beforeSm = `/media/${name}`;
    } catch {}
  }
}
var lightening = false;
async function lightAll() {
  if (lightening) return;
  lightening = true;
  try {
    for (const ex of db.examples) if (ex.published && (!ex.preview || !ex.beforeSm)) { await lightExample(ex); save(); }
  } finally { lightening = false; }
}
setTimeout(() => lightAll().catch(() => {}), 5e3);
// ---- рекламный ролик из примера: 9:16 для TikTok / Reels / Shorts ----
// Фото «до» (крючок) → готовый танец → финальный экран с призывом и адресом сайта.
// Голос за кадром — ElevenLabs через fal.ai, звук танца тише под голосом. Без интерфейса соцсетей.
var AD_TTS = process.env.AD_TTS_MODEL || "fal-ai/elevenlabs/tts/multilingual-v2";
var AD_SITE = (process.env.AD_SITE || "snapdance.us").replace(/^https?:\/\//, "").replace(/\/$/, "");
var AD_FONT = ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf"].find((f) => fs5.existsSync(f)) || "";
var AD_VOICES = { female: "Rachel", male: "Brian" };
var AD_COPY = {
  es: {
    hook: "¿Solo tienes\nuna foto?",
    mid: "La IA la convierte\nen un baile de tendencia",
    endTop: "¿Quieres bailar\ntú también?",
    endBottom: "Enlace en el perfil\no búscalo en Google",
    voice: `¿Solo tienes una foto? Súbela y en unos minutos estarás bailando el baile de moda, sin grabar nada. ¿Quieres probar? Es online: enlace en el perfil, o busca snapdance punto us en Google.`,
    caption: `De una foto a un baile de tendencia 💃 Pruébalo online: enlace en el perfil o busca ${AD_SITE} #baile #tendencia #fyp #parati #ia`
  },
  en: {
    hook: "Got just\none photo?",
    mid: "AI turns it into\na trending dance",
    endTop: "Want to dance\ntoo?",
    endBottom: "Link in bio\nor search it on Google",
    voice: `Got just one photo? Upload it, and in a few minutes you're dancing the latest trend, no filming needed. Want to try? It's online: link in bio, or search snapdance dot u s on Google.`,
    caption: `From one photo to a trending dance 💃 Try it online: link in bio or search ${AD_SITE} #dance #trend #fyp #foryou #ai`
  },
  ru: {
    hook: "Есть только\nодно фото?",
    mid: "Нейросеть превратит его\nв трендовый танец",
    endTop: "Хотите тоже\nзатанцевать?",
    endBottom: "Ссылка в шапке профиля\nили найдите в Google",
    voice: `Есть только одно фото? Загрузите его, и через пару минут вы уже танцуете трендовый танец, ничего не снимая. Хотите попробовать? Это онлайн: ссылка в шапке профиля, или найдите снэпдэнс точка ю эс в Гугле.`,
    caption: `Из одного фото — в трендовый танец 💃 Попробуйте онлайн: ссылка в шапке профиля или ищите ${AD_SITE} #танец #тренд #рекомендации #fyp #нейросеть`
  }
};
async function adVoice(text, lang, voice) {
  const call = (v) => falFetch(`https://fal.run/${AD_TTS}`, { method: "POST", body: JSON.stringify({ text, ...v ? { voice: v } : {}, language_code: lang, speed: 1.05, stability: 0.45, similarity_boost: 0.8, style: 0.35 }) });
  let r = await call(AD_VOICES[voice] || AD_VOICES.female);
  if (!r.ok && r.status === 422) r = await call(null);
  const url = r.data?.audio?.url;
  if (!r.ok || !url) throw new Error("озвучка: " + falError(r.status, r.data).admin);
  const a = await fetch(url);
  if (!a.ok) throw new Error("озвучка: не удалось скачать звук");
  return Buffer.from(await a.arrayBuffer());
}
// drawtext по строкам: ffmpeg 5 не умеет выравнивать многострочный текст по центру
// перенос по словам: ширина строки ~0.6 размера шрифта на символ при кадре 1080 px
function adWrap(text, size) {
  const max = Math.max(8, Math.floor(960 / (size * 0.6)));
  const out = [];
  for (const para of String(text || "").split("\n")) {
    let line = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      if (!line) line = w;
      else if ((line + " " + w).length <= max) line += " " + w;
      else { out.push(line); line = w; }
    }
    if (line) out.push(line);
  }
  return out.slice(0, 4);
}
function adLines(text, { size, color = "white", y, box = false, tmp }) {
  const lines = adWrap(text, size);
  return lines.map((ln, i) => {
    const f = path5.join(tmp, `t${Math.random().toString(36).slice(2)}.txt`);
    fs5.writeFileSync(f, ln);
    return `drawtext=fontfile='${AD_FONT}':textfile='${f}':fontsize=${size}:fontcolor=${color}:x=(w-text_w)/2:y=${y}+${i}*${Math.round(size * 1.22)}:shadowcolor=black@0.6:shadowx=3:shadowy=3${box ? `:box=1:boxcolor=black@0.45:boxborderw=${Math.round(size * 0.28)}` : ""}`;
  }).join(",");
}
// ИИ-копирайтер: новый вариант текста ролика с другим подходом, без обещаний просмотров и денег
var AD_ANGLES = [
  "humor: a funny, self-ironic hook about not being able to dance",
  "challenge: dare the viewer to try the trend themselves",
  "curiosity: a surprising question that makes people watch to the end",
  "transformation: before and after, from a boring photo to a dancing video",
  "FOMO: everyone is posting this trend, you can join in minutes",
  "storytelling: a tiny first-person story in one sentence",
  "practical: no camera, no filming, no dancing skills needed",
  "gift idea: surprise a friend with a dance video from their photo (only with their permission)"
];
var AD_LANG_NAME = { es: "Spanish (Spain), casual and natural", en: "English, casual and natural", ru: "Russian, casual and natural" };
var AD_SITE_SPOKEN = { es: "snapdance punto us", en: "snapdance dot u s", ru: "снэпдэнс точка ю эс" };
async function adCopyAI(lang, avoid = []) {
  const angle = pickOne(AD_ANGLES);
  const prompt = `Write copy for a 14-second vertical ad video (TikTok, Instagram Reels, YouTube Shorts) for ${AD_SITE}: an online service that turns ONE uploaded photo into a video of that person dancing a trending dance, made by AI.
The video: 1) the original photo (3 s) with a big hook text, 2) the dance video (8 s) with a short caption, 3) an end card with the site name.
Language: ${AD_LANG_NAME[lang]}. Angle: ${angle}.
Rules: no promises of views, followers, money or virality; no claims about being the best; no celebrity names; nothing about minors; 18+ only and only with the person's permission if it is someone else's photo.
${avoid.length ? `Do not reuse these hooks: ${avoid.map((h) => JSON.stringify(h)).join(", ")}.` : ""}
Return ONLY JSON with these string fields:
"hook": hook on the photo, max 30 characters,
"mid": caption over the dance, max 46 characters,
"endTop": call to action above the site name, max 30 characters,
"endBottom": where to find it, max 44 characters, must mention the link in the profile/bio and searching it on Google,
"voice": voice-over for the whole video, 25–38 words, spoken naturally, must end by saying the site as "${AD_SITE_SPOKEN[lang]}",
"caption": post caption with 1–2 emoji and 6–8 hashtags, must mention ${AD_SITE}.`;
  const r = await submit2("fal-ai/any-llm", { model: process.env.AD_LLM_MODEL || "google/gemini-2.5-flash", system_prompt: "You are a senior performance-marketing copywriter for short vertical video ads. You answer with valid JSON only.", prompt });
  if (!r.ok) throw new Error("текст: " + r.error.admin);
  let out = "";
  for (let i = 0; i < 40; i++) {
    await new Promise((ok) => setTimeout(ok, 1500));
    const c = await check2(r.job);
    if (c.state === "done") { out = String(c.data?.output || ""); break; }
    if (c.state === "failed") throw new Error("текст: " + c.error);
  }
  const m = out.match(/\{[\s\S]*\}/);
  if (!m) throw new Error("текст: нейросеть не вернула JSON");
  const j = JSON.parse(m[0]), base = AD_COPY[lang];
  const pick = (k, max) => { const v = String(j[k] || "").replace(/\s+/g, " ").trim(); return v && v.length <= max ? v : base[k]; };
  return { hook: pick("hook", 48), mid: pick("mid", 72), endTop: pick("endTop", 48), endBottom: pick("endBottom", 64), voice: pick("voice", 320), caption: pick("caption", 400), angle: angle.split(":")[0] };
}
async function buildAd(ex, lang, voice, copy, key) {
  const C = copy || AD_COPY[lang] || AD_COPY.es;
  if (!AD_FONT) throw new Error("на сервере нет шрифта DejaVu (Dockerfile: fonts-dejavu-core)");
  const tmp = fs5.mkdtempSync(path5.join(MEDIA_DIR, "tmp-ad-"));
  try {
    const voiceFile = path5.join(tmp, "voice.mp3");
    fs5.writeFileSync(voiceFile, await adVoice(C.voice, lang, voice));
    const vInfo = await probe2(voiceFile), dInfo = await probe2(fileOf(ex.after));
    const X = 0.3, D1 = 2.8, D2 = Math.max(4, Math.min(dInfo.duration || 8, 9));
    const D3 = Math.max(3.6, (vInfo.duration || 12) + 0.8 - (D1 + D2 - 2 * X));
    const T = D1 + D2 + D3 - 2 * X;
    const W = 1080, H = 1920, cover = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1`;
    const s1 = `[0:v]${cover},zoompan=z='1+0.0022*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=30,${adLines(C.hook, { size: 92, y: 340, box: true, tmp })},format=yuv420p,fps=30,trim=duration=${D1},setpts=PTS-STARTPTS,settb=AVTB[s1]`;
    // безопасная зона TikTok/Reels: сверху ~260 px занимают вкладки и поиск, справа — кнопки, снизу — подпись.
    // Текст ставим под поиском, а исходное фото — маленькой карточкой слева сверху, как в примерах на сайте
    const s2 = `[1:v]${cover},fps=30[d2];[4:v]scale=300:400:force_original_aspect_ratio=increase,crop=300:400,pad=312:412:6:6:color=white,setsar=1,fps=30[pip];[d2][pip]overlay=40:560:eof_action=pass,${adLines(C.mid, { size: 58, y: 300, box: true, tmp })},format=yuv420p,trim=duration=${D2},setpts=PTS-STARTPTS,settb=AVTB[s2]`;
    const s3 = `[2:v]${adLines(C.endTop, { size: 80, y: 560, tmp })},${adLines(AD_SITE, { size: 112, color: "0xC6FF3D", y: 860, tmp })},${adLines(C.endBottom, { size: 56, y: 1080, tmp })},format=yuv420p,fps=30,settb=AVTB[s3]`;
    const vx = `[s1][s2]xfade=transition=fade:duration=${X}:offset=${(D1 - X).toFixed(2)}[x1];[x1][s3]xfade=transition=fade:duration=${X}:offset=${(D1 + D2 - 2 * X).toFixed(2)},format=yuv420p[v]`;
    const ms = Math.round((D1 - X) * 1e3);
    const ax = dInfo.audio
      ? `[1:a]atrim=duration=${D2},asetpts=PTS-STARTPTS,volume=0.32,afade=t=out:st=${(D2 - 0.6).toFixed(2)}:d=0.6,adelay=${ms}|${ms}[m];[3:a]adelay=250|250,volume=1.5[vo];[m][vo]amix=inputs=2:duration=longest:normalize=0,apad,atrim=duration=${T.toFixed(2)}[a]`
      : `[3:a]adelay=250|250,volume=1.5,apad,atrim=duration=${T.toFixed(2)}[a]`;
    const out = `ad-${ex.id}-${key || lang}.mp4`;
    await exec(FFMPEG, [
      "-y", "-hide_banner", "-loglevel", "error",
      "-loop", "1", "-framerate", "30", "-t", String(D1 + 0.5), "-i", fileOf(ex.before),
      "-i", fileOf(ex.after),
      "-f", "lavfi", "-i", `color=c=0x0c0b10:s=${W}x${H}:d=${D3.toFixed(2)}:r=30`,
      "-i", voiceFile,
      "-loop", "1", "-framerate", "30", "-t", String(D2 + 0.5), "-i", fileOf(ex.before),
      "-filter_complex", [s1, s2, s3, vx, ax].join(";"),
      "-map", "[v]", "-map", "[a]", "-t", T.toFixed(2),
      "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-profile:v", "high", "-pix_fmt", "yuv420p", "-r", "30",
      "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart",
      path5.join(MEDIA_DIR, out)
    ], 8 * 60e3);
    return { url: `/media/${out}?v=${Date.now()}`, caption: C.caption, seconds: Math.round(T), hook: C.hook };
  } finally {
    fs5.rmSync(tmp, { recursive: true, force: true });
  }
}
// text: "std" — стандартный текст (один ролик на язык), "ai" — новый вариант от ИИ (каждый раз отдельный ролик)
async function startAd(id, lang, voice, text = "std") {
  const ex = db.examples.find((x) => x.id === id);
  if (!ex) throw new UserError("Пример не найден.", 404);
  if (!mediaExists(ex.before) || !mediaExists(ex.after)) throw new UserError("Файлы примера не найдены.");
  lang = AD_COPY[lang] ? lang : "es";
  ex.ads ||= {};
  const ai = text === "ai";
  const n = ai ? Object.keys(ex.ads).filter((k) => k.startsWith(lang + "-ai")).length + 1 : 0;
  const key = ai ? `${lang}-ai${n}` : lang;
  if (ex.ads[key]?.status === "working") return ex.ads[key];
  ex.ads[key] = { status: "working", started: Date.now(), voice, lang, text: ai ? "ai" : "std", n };
  save();
  (async () => {
    const avoid = Object.values(ex.ads).filter((a) => a?.lang === lang && a.hook).map((a) => a.hook);
    const copy = ai ? await adCopyAI(lang, avoid) : null;
    return buildAd(ex, lang, voice, copy, key).then((r) => ({ ...r, angle: copy?.angle || "" }));
  })().then((r) => {
    ex.ads[key] = { status: "done", ...r, voice, lang, text: ai ? "ai" : "std", n, created: Date.now() };
    save();
  }).catch((e) => {
    ex.ads[key] = { status: "failed", error: String(e.message || e).slice(0, 300), voice, lang, text: ai ? "ai" : "std", n };
    save();
  });
  return ex.ads[key];
}
function removeAd(id, key) {
  const ex = db.examples.find((x) => x.id === id);
  const a = ex?.ads?.[key];
  if (!a) throw new UserError("Ролик не найден.", 404);
  if (a.url) fs5.rmSync(fileOf(a.url), { force: true });
  delete ex.ads[key];
  save();
}
// после перезапуска сервера незаконченные ролики помечаем как прерванные
for (const ex of db.examples) for (const [l, a] of Object.entries(ex.ads || {})) if (a?.status === "working") ex.ads[l] = { status: "failed", error: "сервер перезапустился — нажмите ещё раз" };


// src/characters.mjs — свои ИИ-блогеры-танцоры для аккаунтов студии.
// 1) 4 варианта лица уникального футуристичного персонажа → 2) выбранный вариант превращается в «паспорт
// внешности» из трёх фото (полный рост, лицо анфас, лицо 3/4). Эти фото загружают в обычную генерацию
// на сайте, чтобы лицо было одинаковым во всех роликах. Персонажи вымышленные, совершеннолетние.
db.characters ||= [];
var CHAR_T2I = process.env.CHAR_T2I_MODEL || "fal-ai/nano-banana-pro";
var CHAR_EDIT = process.env.CHAR_EDIT_MODEL || "fal-ai/nano-banana-pro/edit";
var pickOne = (a) => a[Math.floor(Math.random() * a.length)];
var CHAR_POOL = {
  hair: [
    "a platinum-white bob with a razor-sharp blunt fringe and iridescent violet tips",
    "glossy jet-black hair in two high space buns with neon-lime streaks",
    "a silver buzz cut with fine geometric lines shaved on the sides",
    "long holographic lilac hair in a sleek high ponytail",
    "a copper-red wolf cut with chrome-silver highlights",
    "deep teal box braids with tiny metallic rings",
    "a sculpted ash-blue undercut with a long side-swept top",
    "white-blonde curls with a pale pink ombré"
  ],
  eyes: [
    "striking heterochromia: one ice-blue eye and one amber eye",
    "pale silver-grey eyes with a faint luminous ring",
    "vivid emerald-green eyes",
    "dark eyes framed by a thin graphic metallic-violet eyeliner",
    "light hazel eyes with gold flecks"
  ],
  marks: [
    "a thin glowing line tattoo along the left cheekbone",
    "a constellation of small freckles across the nose",
    "a tiny chrome stud above the right eyebrow",
    "a delicate pattern of silver dots under the eyes",
    "a small geometric tattoo just below the left ear",
    "a beauty mark above the upper lip and a slim silver septum ring"
  ],
  outfit: [
    "a cropped iridescent techwear jacket over a black top, black cargo pants and chunky white sneakers",
    "a fitted metallic-silver bomber jacket, black joggers and platform sneakers",
    "an oversized translucent jacket over a neon-lime sports top, wide grey trousers and futuristic trainers",
    "a black high-collar techwear vest with reflective straps, slim black pants and white sneakers",
    "a lilac holographic windbreaker, white crop top, baggy denim and chunky sneakers"
  ]
};
var GENDER = { female: "young woman", male: "young man", nb: "androgynous young person" };
var publicChar = (c) => ({ ...c, faceJob: void 0, sheetJobs: void 0 });

function charIdentity(c) {
  return `a fictional adult ${GENDER[c.gender] || GENDER.female} in their mid-twenties with a unique futuristic look: ${c.look}`;
}
async function createCharacter(b) {
  const c = {
    id: newId(),
    name: clean2(b.name, 40) || "Nova",
    gender: GENDER[b.gender] ? b.gender : "female",
    idea: clean2(b.idea, 300),
    look: [pickOne(CHAR_POOL.hair), pickOne(CHAR_POOL.eyes), pickOne(CHAR_POOL.marks)].join(", "),
    outfit: pickOne(CHAR_POOL.outfit),
    status: "faces",
    candidates: [],
    created: Date.now()
  };
  const prompt = [
    `Photorealistic portrait photo of ${charIdentity(c)}.`,
    c.idea ? `The owner's wishes take priority over any feature above if they conflict: ${c.idea}.` : "",
    "A charismatic social-media dance creator, confident friendly expression. Head and shoulders, facing the camera, natural skin texture with pores, sharp focus, soft studio light, plain light-grey background.",
    "Not a celebrity and not resembling any real person. Each image shows a slightly different take on the same concept."
  ].filter(Boolean).join(" ");
  const r = await submit2(CHAR_T2I, { prompt, num_images: 4, aspect_ratio: "3:4", resolution: "1K", output_format: "jpeg" }, ["resolution", "output_format"]);
  if (!r.ok) throw new UserError("Не удалось запустить генерацию: " + r.error.admin, 502);
  c.faceJob = r.job;
  c.prompt = prompt;
  db.characters.unshift(c);
  save();
  return c;
}
async function pickCharacter(id, index) {
  if (!publicUrl("/media/x")) throw new UserError("Не задан адрес сайта: Railway → Variables → PUBLIC_URL = https://snapdance.us.");
  const c = db.characters.find((x) => x.id === id);
  if (!c) throw new UserError("Персонаж не найден.", 404);
  const face = c.candidates[index];
  if (!face || !mediaExists(face)) throw new UserError("Вариант не найден.");
  c.picked = face;
  const same = `The same person as in the reference photo: identical face, facial proportions, hairstyle and hair color, eye colors, skin tone and every distinctive mark (${c.look}). Photorealistic, natural skin texture, sharp focus.`;
  const shots = {
    full: `${same} Full-body photo, standing naturally, head to toe visible with space around, facing the camera, wearing ${c.outfit}. Plain light-grey studio background, soft even light, vertical framing.`,
    face: `${same} Close-up of the face, front view, neutral relaxed expression, even soft light, plain light-grey background.`,
    angle: `${same} Three-quarter view portrait, head and shoulders, slight smile, wearing ${c.outfit}, plain light-grey background.`
  };
  c.sheetJobs = {};
  c.photos = {};
  for (const [k, prompt] of Object.entries(shots)) {
    const r = await submit2(CHAR_EDIT, { prompt, image_urls: [ref(face)], num_images: 1, aspect_ratio: k === "full" ? "9:16" : "3:4", resolution: "2K", output_format: "jpeg" }, ["resolution", "output_format"]);
    if (!r.ok) throw new UserError("Не удалось запустить опорные фото: " + r.error.admin, 502);
    c.sheetJobs[k] = r.job;
  }
  c.status = "sheet";
  c.error = "";
  save();
  return c;
}
var charStepping = false;
async function stepCharacters() {
  if (charStepping) return;
  charStepping = true;
  try {
    for (const c of db.characters) {
      if (c.status === "faces" && c.faceJob) {
        const st = await check2(c.faceJob);
        if (st.state === "failed") { c.status = "failed"; c.error = st.error; delete c.faceJob; }
        if (st.state === "done") {
          const imgs = imagesOf(st.data).slice(0, 4);
          c.candidates = [];
          for (let i = 0; i < imgs.length; i++) c.candidates.push(await saveRemote(imgs[i], `chr-${c.id}-c${i}`, "jpg"));
          c.status = c.candidates.length ? "pick" : "failed";
          if (!c.candidates.length) c.error = "модель не вернула фото";
          delete c.faceJob;
        }
        save();
      }
      if (c.status === "sheet" && c.sheetJobs) {
        for (const [k, job] of Object.entries(c.sheetJobs)) {
          if (!job || c.photos[k]) continue;
          const st = await check2(job);
          if (st.state === "failed") { c.status = "failed"; c.error = `опорное фото (${k}): ${st.error}`; }
          if (st.state === "done") {
            const u = imagesOf(st.data)[0];
            if (u) c.photos[k] = await saveRemote(u, `chr-${c.id}-${k}`, "jpg");
          }
        }
        if (c.status === "sheet" && ["full", "face", "angle"].every((k) => c.photos[k])) { c.status = "ready"; delete c.sheetJobs; }
        save();
      }
    }
  } finally {
    charStepping = false;
  }
}
setInterval(() => {
  if (db.characters.some((c) => c.status === "faces" || c.status === "sheet")) stepCharacters().catch(() => {});
}, 5e3);
function removeCharacter(id) {
  const c = db.characters.find((x) => x.id === id);
  if (!c) throw new UserError("Персонаж не найден.", 404);
  for (const p of [...c.candidates || [], ...Object.values(c.photos || {})]) if (p) fs5.rmSync(fileOf(p), { force: true });
  db.characters = db.characters.filter((x) => x !== c);
  save();
}

// src/server.mjs
var { UserError: UserError2 } = fal_exports;
var BRAND = process.env.STUDIO_NAME || "SnapDance";
var CONTACT = process.env.CONTACT_EMAIL || "";
var ROOT = path6.dirname(fileURLToPath(import.meta.url));
var PUBLIC = fs6.existsSync(path6.join(ROOT, "public", "index.html")) ? path6.join(ROOT, "public") : ROOT;
var PORT = process.env.PORT || 3e3;
var FFMPEG_OK = null;
hasFfmpeg().then((ok) => {
  FFMPEG_OK = ok;
  if (!ok) console.warn("ffmpeg \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u2014 \u0432\u0438\u0434\u0435\u043E \u0431\u0443\u0434\u0443\u0442 \u0431\u0435\u0437 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \xAB\u043A\u0430\u043A \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\xBB");
});
var json = (res, data, status = 200) => {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(data));
};
async function readBody(req, limit = 1e6) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw new UserError2("\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043F\u0440\u043E\u0441.", 413);
    chunks.push(c);
  }
  return Buffer.concat(chunks).toString("utf8");
}
var body = async (req, limit) => {
  const raw = await readBody(req, limit);
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    throw new UserError2("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441.");
  }
};
function origin(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0];
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0];
  const o = cleanOrigin(process.env.PUBLIC_URL) || `${/^(localhost|127\.)/.test(host) ? "http" : proto}://${host}`;
  noteOrigin(o);
  return o;
}
var PACK_ES = { start: "Inicio", pop: "Tendencia", pro: "Estudio" };
var packs = () => db.settings.packs.map((p) => p.name?.es ? p : { ...p, name: { ...p.name, es: PACK_ES[p.id] || p.name?.en || p.name?.ru || p.id } });
var currency = () => db.settings.currency || "eur";
function clientKey(req) {
  const k = normKey(req.headers["x-key"]);
  if (!db.keys[k]) throw new UserError2("\u041A\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041A\u0443\u043F\u0438\u0442\u0435 \u0440\u0443\u0431\u0438\u043D\u044B \u0438\u043B\u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u043A\u043E\u0434.", 401);
  return k;
}
function isAdmin(req) {
  const pass = process.env.ADMIN_PASSWORD || "";
  if (!pass) throw new UserError2("\u0410\u0434\u043C\u0438\u043D\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430: \u0437\u0430\u0434\u0430\u0439\u0442\u0435 ADMIN_PASSWORD \u0432 Railway \u2192 Variables.", 403);
  const a = crypto3.createHash("sha256").update(pass).digest(), b = crypto3.createHash("sha256").update(String(req.headers["x-admin"] || "")).digest();
  if (!crypto3.timingSafeEqual(a, b)) throw new UserError2("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C.", 401);
}
function fulfill(session) {
  if (!session || session.payment_status !== "paid") return null;
  const existing = db.orders.find((o) => o.id === session.id);
  if (existing) return { key: existing.key, added: 0, credits: db.keys[existing.key]?.credits ?? 0 };
  const credits = parseInt(session.metadata?.credits, 10) || 0;
  let key = normKey(session.metadata?.key);
  const email = session.customer_details?.email || session.customer_email || "";
  if (!db.keys[key]) {
    key = newKey();
    db.keys[key] = { credits: 0, spent: 0, email, created: Date.now(), source: "stripe", note: "" };
  }
  db.keys[key].credits += credits;
  if (email && !db.keys[key].email) db.keys[key].email = email;
  db.orders.unshift({ id: session.id, key, email, pack: session.metadata?.pack || "", credits, amount: (session.amount_total || 0) / 100, currency: session.currency || currency(), created: Date.now() });
  save();
  return { key, added: credits, credits: db.keys[key].credits };
}
// src/tiktok.mjs — публикация в TikTok через официальный Content Posting API (Direct Post)
// Railway → Variables: TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET. Redirect URI в TikTok Developers: {PUBLIC_URL}/api/tiktok/callback
var TT_API = "https://open.tiktokapis.com";
var ttKey = () => (process.env.TIKTOK_CLIENT_KEY || "").trim();
var ttSecret = () => (process.env.TIKTOK_CLIENT_SECRET || "").trim();
var ttEnabled = () => Boolean(ttKey() && ttSecret());
var ttRedirect = () => (cleanOrigin(process.env.PUBLIC_URL) || ORIGIN || "") + "/api/tiktok/callback";
var ttStates = /* @__PURE__ */ new Map();
var TT_ERR = {
  unaudited_client_can_only_post_to_private_accounts: "Пока TikTok не одобрил приложение, публикация работает только для закрытых аккаунтов и в режиме \xABТолько я\xBB.",
  spam_risk_too_many_posts: "TikTok: на сегодня лимит публикаций исчерпан. Попробуйте завтра.",
  spam_risk_user_banned_from_posting: "TikTok запретил этому аккаунту публиковать.",
  reached_active_user_cap: "TikTok: дневной лимит приложения исчерпан. Попробуйте позже.",
  privacy_level_option_mismatch: "Выберите, кто увидит видео.",
  rate_limit_exceeded: "TikTok: слишком часто. Подождите минуту.",
  access_token_invalid: "Вход в TikTok устарел — подключите TikTok заново.",
  scope_not_authorized: "Нет разрешения на публикацию — подключите TikTok заново."
};
function ttNeed() {
  if (!ttEnabled()) throw new UserError2("Публикация в TikTok ещё не настроена.", 503);
}
async function ttToken(params) {
  const r = await fetch(TT_API + "/v2/oauth/token/", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", "cache-control": "no-cache" },
    body: new URLSearchParams({ client_key: ttKey(), client_secret: ttSecret(), ...params })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new UserError2("TikTok не дал доступ: " + String(d.error_description || d.error || r.status).slice(0, 160), 502);
  return { open_id: d.open_id, scope: d.scope || "", access_token: d.access_token, refresh_token: d.refresh_token, expires_at: Date.now() + (d.expires_in || 86400) * 1e3, refresh_expires_at: Date.now() + (d.refresh_expires_in || 31536e3) * 1e3 };
}
async function ttAccess(key) {
  const t = db.keys[key]?.tiktok;
  if (!t) return null;
  if (t.expires_at - Date.now() > 6e4) return t.access_token;
  if (!t.refresh_token || t.refresh_expires_at < Date.now()) {
    delete db.keys[key].tiktok;
    save();
    return null;
  }
  try {
    db.keys[key].tiktok = { ...t, ...await ttToken({ grant_type: "refresh_token", refresh_token: t.refresh_token }) };
    save();
    return db.keys[key].tiktok.access_token;
  } catch {
    delete db.keys[key].tiktok;
    save();
    return null;
  }
}
async function ttCall(key, pathName, payload) {
  const tok = await ttAccess(key);
  if (!tok) throw new UserError2("Подключите TikTok.", 401);
  const r = await fetch(TT_API + pathName, { method: "POST", headers: { authorization: "Bearer " + tok, "content-type": "application/json; charset=UTF-8" }, body: JSON.stringify(payload || {}) });
  const d = await r.json().catch(() => ({}));
  const code = d?.error?.code || (r.ok ? "ok" : "http_" + r.status);
  if (code !== "ok") {
    if (code === "access_token_invalid") {
      delete db.keys[key].tiktok;
      save();
    }
    throw new UserError2(TT_ERR[code] || "TikTok: " + String(d?.error?.message || code).slice(0, 200), r.status >= 400 && r.status < 500 ? r.status === 401 ? 401 : 400 : 502);
  }
  return d.data || {};
}
async function ttCreator(key) {
  const d = await ttCall(key, "/v2/post/publish/creator_info/query/", {});
  return {
    connected: true,
    nickname: d.creator_nickname || "",
    username: d.creator_username || "",
    avatar: d.creator_avatar_url || "",
    privacy: Array.isArray(d.privacy_level_options) ? d.privacy_level_options : [],
    commentDisabled: !!d.comment_disabled,
    duetDisabled: !!d.duet_disabled,
    stitchDisabled: !!d.stitch_disabled,
    maxSec: d.max_video_post_duration_sec || 0
  };
}
async function ttPost(key, b) {
  const j = db.jobs.find((x) => x.id === String(b.id || "") && x.key === key);
  if (!j || j.status !== "done" || !j.result || !mediaExists(j.result)) throw new UserError2("Видео не найдено.", 404);
  const c = await ttCreator(key);
  const privacy = String(b.privacy || "");
  if (!c.privacy.includes(privacy)) throw new UserError2(TT_ERR.privacy_level_option_mismatch);
  if (c.maxSec && j.seconds > c.maxSec) throw new UserError2(`TikTok принимает от этого аккаунта видео до ${c.maxSec} сек.`);
  const brandContent = !!b.brandContent, brandOrganic = !!b.brandOrganic;
  if (brandContent && privacy === "SELF_ONLY") throw new UserError2("Рекламный контент нельзя публиковать с видимостью \xABТолько я\xBB.");
  const file = fileOf(j.result), size = fs4.statSync(file).size;
  // до 64 МБ — одним куском; больше — кусками по 10 МБ (последний забирает остаток)
  const chunk = size <= 64e6 ? size : 1e7, count = size <= 64e6 ? 1 : Math.floor(size / chunk);
  const d = await ttCall(key, "/v2/post/publish/video/init/", {
    post_info: {
      title: String(b.title || "").slice(0, 2200),
      privacy_level: privacy,
      disable_comment: c.commentDisabled || !b.allowComment,
      disable_duet: c.duetDisabled || !b.allowDuet,
      disable_stitch: c.stitchDisabled || !b.allowStitch,
      video_cover_timestamp_ms: 800,
      brand_content_toggle: brandContent,
      brand_organic_toggle: brandOrganic,
      is_aigc: true
    },
    source_info: { source: "FILE_UPLOAD", video_size: size, chunk_size: chunk, total_chunk_count: count }
  });
  if (!d.upload_url || !d.publish_id) throw new UserError2("TikTok не дал адрес для загрузки.", 502);
  const fd = fs4.openSync(file, "r");
  try {
    for (let i = 0; i < count; i++) {
      const start = i * chunk, end = i === count - 1 ? size - 1 : start + chunk - 1, len = end - start + 1;
      const buf = Buffer.alloc(len);
      fs4.readSync(fd, buf, 0, len, start);
      let r;
      for (let a = 0; a < 3; a++) {
        r = await fetch(d.upload_url, { method: "PUT", headers: { "content-type": "video/mp4", "content-length": String(len), "content-range": `bytes ${start}-${end}/${size}` }, body: buf });
        if (r.status < 500) break;
        await new Promise((ok) => setTimeout(ok, 1500));
      }
      if (![200, 201, 206].includes(r.status)) throw new UserError2(`TikTok не принял файл (${r.status}).`, 502);
    }
  } finally {
    fs4.closeSync(fd);
  }
  j.tiktok = { publish_id: d.publish_id, at: Date.now(), privacy };
  save();
  return { publishId: d.publish_id };
}
async function ttStatus(key, id) {
  const j = db.jobs.find((x) => x.key === key && x.tiktok?.publish_id === id);
  if (!j) throw new UserError2("Публикация не найдена.", 404);
  const d = await ttCall(key, "/v2/post/publish/status/fetch/", { publish_id: id });
  j.tiktok.status = d.status || "";
  if (d.fail_reason) j.tiktok.fail = d.fail_reason;
  save();
  return { status: d.status || "", fail: d.fail_reason || "" };
}

// src/iap.mjs — покупки рубинов в iOS-приложении (StoreKit 2). Проверяем подпись Apple у транзакции и начисляем рубины.
// Railway → Variables (необязательно): IOS_BUNDLE_ID (по умолчанию us.snapdance.app)
var IOS_BUNDLE = () => (process.env.IOS_BUNDLE_ID || "us.snapdance.app").trim();
var iapProduct = (packId) => `${IOS_BUNDLE()}.rubies.${packId}`;
// Пакеты iOS-приложения (свои, не как на сайте): Railway → Variables → IOS_PACKS="start:480,pop:960,pro:1440" (по 158 💎 за видео 15 сек ≈ $2,67)
var iosPacks = () => String(process.env.IOS_PACKS || "start:480,pop:960,pro:1440").split(",").map((x) => x.trim().split(":")).filter(([id, n]) => id && +n > 0).map(([id, n]) => ({ id, credits: +n, popular: id === "pop" }));
// SHA-256 отпечаток корневого сертификата Apple Root CA - G3
var APPLE_ROOT_G3 = "63343ABFB89A6A03EBB57E9B3F5FA7BE7C4F5C756F3017B3A8C488C3653E9179";
var b64u = (s2) => Buffer.from(String(s2).replace(/-/g, "+").replace(/_/g, "/"), "base64");
function verifyAppleJWS(jws) {
  const parts = String(jws || "").split(".");
  if (parts.length !== 3) throw new UserError2("Некорректная покупка.");
  const head = JSON.parse(b64u(parts[0]).toString("utf8"));
  if (head.alg !== "ES256" || !Array.isArray(head.x5c) || head.x5c.length < 3) throw new UserError2("Некорректная покупка.");
  const certs = head.x5c.map((c) => new crypto3.X509Certificate(Buffer.from(c, "base64")));
  const root = certs[certs.length - 1];
  if (root.fingerprint256.replace(/:/g, "").toUpperCase() !== APPLE_ROOT_G3) throw new UserError2("Покупка не от Apple.", 403);
  for (let i = 0; i < certs.length - 1; i++) {
    if (!certs[i].verify(certs[i + 1].publicKey) || !certs[i].checkIssued(certs[i + 1])) throw new UserError2("Покупка не от Apple.", 403);
  }
  const ok = crypto3.verify("sha256", Buffer.from(parts[0] + "." + parts[1]), { key: certs[0].publicKey, dsaEncoding: "ieee-p1363" }, b64u(parts[2]));
  if (!ok) throw new UserError2("Подпись покупки не сходится.", 403);
  return JSON.parse(b64u(parts[1]).toString("utf8"));
}
function iapFulfill(b) {
  const tx = verifyAppleJWS(b.jws);
  if (tx.bundleId !== IOS_BUNDLE()) throw new UserError2("Покупка из другого приложения.", 403);
  if (tx.revocationDate) throw new UserError2("Покупка отменена.", 403);
  const pack = iosPacks().find((p) => iapProduct(p.id) === tx.productId);
  if (!pack) throw new UserError2("Пакет не найден.");
  const orderId = "iap:" + tx.transactionId;
  const existing = db.orders.find((o) => o.id === orderId);
  if (existing) return { key: existing.key, added: 0, credits: db.keys[existing.key]?.credits ?? 0 };
  let key = normKey(b.key);
  if (!db.keys[key]) {
    key = newKey();
    db.keys[key] = { credits: 0, spent: 0, email: "", created: Date.now(), source: "ios", note: "" };
  }
  const qty = Math.max(1, parseInt(tx.quantity, 10) || 1);
  const credits = pack.credits * qty;
  db.keys[key].credits += credits;
  db.orders.unshift({ id: orderId, key, email: "", pack: pack.id, credits, amount: (tx.price || 0) / 1e3, currency: String(tx.currency || "").toLowerCase(), created: Date.now(), source: "ios", env: tx.environment || "" });
  save();
  return { key, added: credits, credits: db.keys[key].credits, pack: pack.id };
}

// Код для проверяющего Apple (App Review): Railway → Variables → APPLE_REVIEW_CODE. Пополняется до 500 рубинов при запуске.
(function reviewCode() {
  const k = normKey(process.env.APPLE_REVIEW_CODE);
  if (!/^SD-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(k)) return;
  db.keys[k] ||= { credits: 0, spent: 0, email: "", created: Date.now(), source: "review", note: "Apple App Review" };
  if (db.keys[k].credits < 500) db.keys[k].credits = 500;
  save();
})();

var routes = {
  "GET /api/iap/products": async (req, res) => json(res, { products: iosPacks().map((p) => ({ productId: iapProduct(p.id), pack: p.id, credits: p.credits, popular: !!p.popular })) }),
  "POST /api/iap/verify": async (req, res) => json(res, iapFulfill(await body(req, 2e5))),
  "GET /api/tiktok/me": async (req, res) => {
    const k = clientKey(req);
    if (!ttEnabled()) return json(res, { enabled: false, connected: false });
    if (!db.keys[k].tiktok) return json(res, { enabled: true, connected: false });
    try {
      json(res, { enabled: true, ...await ttCreator(k) });
    } catch (e) {
      if (!db.keys[k].tiktok) return json(res, { enabled: true, connected: false });
      throw e;
    }
  },
  "POST /api/tiktok/start": async (req, res) => {
    ttNeed();
    const k = clientKey(req);
    const b = await body(req);
    const state = crypto3.randomBytes(16).toString("hex");
    for (const [s2, v] of ttStates) if (v.at < Date.now() - 6e5) ttStates.delete(s2);
    ttStates.set(state, { key: k, at: Date.now(), back: /^[\w-]{4,40}$/.test(b.job || "") ? b.job : "" });
    const q = new URLSearchParams({ client_key: ttKey(), scope: "user.info.basic,video.publish", response_type: "code", redirect_uri: ttRedirect(), state });
    json(res, { url: "https://www.tiktok.com/v2/auth/authorize/?" + q });
  },
  "GET /api/tiktok/callback": async (req, res, url) => {
    const st = ttStates.get(url.searchParams.get("state") || "");
    ttStates.delete(url.searchParams.get("state") || "");
    let to = "/?tt=";
    if (!st || st.at < Date.now() - 6e5 || !db.keys[st.key]) to += "expired";
    else if (url.searchParams.get("error") || !url.searchParams.get("code")) to += "denied";
    else {
      try {
        db.keys[st.key].tiktok = await ttToken({ grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: ttRedirect() });
        save();
        to += "ok" + (st.back ? "&job=" + st.back : "");
      } catch (e) {
        console.error("TikTok OAuth:", e.message);
        to += "fail";
      }
    }
    res.writeHead(302, { location: to, "cache-control": "no-store" });
    res.end();
  },
  "POST /api/tiktok/post": async (req, res) => {
    ttNeed();
    const k = clientKey(req);
    json(res, await ttPost(k, await body(req)));
  },
  "GET /api/tiktok/status": async (req, res, url) => {
    ttNeed();
    const k = clientKey(req);
    json(res, await ttStatus(k, String(url.searchParams.get("id") || "")));
  },
  "POST /api/tiktok/disconnect": async (req, res) => {
    const k = clientKey(req);
    const t = db.keys[k].tiktok;
    if (t && ttEnabled()) await fetch(TT_API + "/v2/oauth/revoke/", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_key: ttKey(), client_secret: ttSecret(), token: t.access_token }) }).catch(() => {});
    delete db.keys[k].tiktok;
    save();
    json(res, { ok: true });
  },
  "GET /api/config": async (req, res) => json(res, {
    brand: BRAND,
    contact: CONTACT,
    currency: currency(),
    stripe: stripeEnabled(),
    packs: packs(),
    catalog: publicCatalog(oldApp(req), isApp(req), newApp(req)),
    trial: { seconds: TRIAL_SEC, open: (!isApp(req) || newApp(req)) && trialOpen(trialIp(req), db.keys[normKey(req.headers["x-key"])] ? normKey(req.headers["x-key"]) : "") },
    styles: STYLES.map(({ id, icon, name, hint }) => ({ id, icon, name, hint })),
    examples: published(),
    tiktokDirect: ttEnabled()
  }),
  "POST /api/voice": async (req, res) => {
    origin(req);
    json(res, await voiceToText(req, await body(req, 2e6)));
  },
  "GET /api/me": async (req, res) => {
    const k = clientKey(req);
    json(res, { key: k, credits: db.keys[k].credits });
  },
  "POST /api/quote": async (req, res) => json(res, estimate("", { ...await body(req), site: !isApp(req) })),
  "POST /api/trial": async (req, res) => {
    origin(req);
    const ip = trialIp(req);
    if (isApp(req) && !newApp(req) || !trialOpen(ip, "")) throw new UserError("The free video has already been used. Buy rubies to make more.", 402);
    trialTry(ip);
    const key = newKey();
    db.keys[key] = { credits: 0, spent: 0, email: "", created: Date.now(), source: "trial", note: "" };
    save();
    json(res, { key, credits: 0 });
  },
  "POST /api/upload": async (req, res, url) => {
    const k = clientKey(req);
    origin(req);
    const kind = url.searchParams.get("kind") === "video" ? "video" : "photo";
    json(res, await upload(req, k, kind));
  },
  "POST /api/jobs": async (req, res) => {
    const k = clientKey(req);
    origin(req);
    const j = await create(k, { ...await body(req), oldApp: oldApp(req), newApp: newApp(req), site: !isApp(req), trialIp: trialIp(req) });
    json(res, { job: summary(j), credits: db.keys[k].credits });
  },
  "GET /api/jobs": async (req, res) => {
    const k = clientKey(req);
    origin(req);
    if (db.jobs.some((j) => j.key === k && j.status === "working")) await poll();
    json(res, { credits: db.keys[k].credits, jobs: mine(k) });
  },
  "POST /api/report": async (req, res) => {
    json(res, { ok: true, id: addReport(req, await body(req)).id });
  },
  "POST /api/jobs/report": async (req, res) => {
    const k = clientKey(req);
    const b = await body(req);
    const j = db.jobs.find((x) => x.id === String(b.id || "") && x.key === k);
    if (!j) throw new UserError2("Video not found.", 404);
    const day = Date.now() - 864e5, ip = reportIp(req);
    if (db.reports.filter((r) => r.ip === ip && r.created > day).length >= 20) throw new UserError2("Too many reports.", 429);
    const r = { id: newId(), created: Date.now(), link: "/media/sd-" + j.id + ".mp4", email: "(in-app report)", reason: ["consent", "minor", "sexual", "other"].includes(b.reason) ? b.reason : "other", details: "Reported from the iOS app", lang: HOME_LANGS.includes(b.lang) ? b.lang : "en", status: "new", ip, job: j.id };
    db.reports.unshift(r);
    if (db.reports.length > 2000) db.reports.length = 2000;
    save();
    json(res, { ok: true, id: r.id });
  },
  "POST /api/jobs/delete": async (req, res) => {
    const k = clientKey(req);
    remove(k, (await body(req)).id, /SnapDanceApp/.test(String(req.headers["x-client"] || "")));
    json(res, { ok: true });
  },
  "POST /api/caption": async (req, res) => {
    clientKey(req);
    json(res, { caption: await caption({ ...await body(req), lang: langOf(req) }) });
  },
  // оплата
  "POST /api/checkout": async (req, res) => {
    if (!stripeEnabled()) throw new UserError2("\u041E\u043F\u043B\u0430\u0442\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430.", 503);
    const b = await body(req);
    const pack = packs().find((p) => p.id === b.pack);
    if (!pack) throw new UserError2("\u041F\u0430\u043A\u0435\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D.");
    const key = db.keys[normKey(b.key)] ? normKey(b.key) : "";
    const s = await createCheckout({ pack, currency: currency(), key, origin: origin(req), lang: HOME_LANGS.includes(b.lang) ? b.lang : langOf(req), brand: BRAND });
    json(res, { url: s.url });
  },
  "GET /api/checkout/confirm": async (req, res, url) => {
    const id = url.searchParams.get("session_id") || "";
    if (!/^cs_[\w]+$/.test(id)) throw new UserError2("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043F\u043B\u0430\u0442\u0451\u0436.");
    const sess = await retrieveSession(id);
    const r = fulfill(sess);
    if (r) Object.assign(r, { pack: sess.metadata?.pack || "", amount: (sess.amount_total || 0) / 100, currency: sess.currency || currency() });
    if (!r) throw new UserError2("\u041F\u043B\u0430\u0442\u0451\u0436 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.", 402);
    json(res, r);
  },
  "POST /api/stripe/webhook": async (req, res) => {
    const raw = await readBody(req, 1e6);
    const event = verifyWebhook(raw, req.headers["stripe-signature"]);
    if (!event) return json(res, { error: "bad signature" }, 400);
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") fulfill(event.data.object);
    json(res, { received: true });
  },
  "GET /api/health": async (req, res) => {
    const p = await probe();
    json(res, {
      fal: p.text,
      falOk: p.ok,
      ffmpeg: FFMPEG_OK ? "\u0435\u0441\u0442\u044C" : "\u043D\u0435\u0442 (\u0432\u0438\u0434\u0435\u043E \u0431\u0435\u0437 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \xAB\u043A\u0430\u043A \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\xBB)",
      stripe: (await check()).text,
      webhook: webhookEnabled() ? "\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D" : "\u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D (STRIPE_WEBHOOK_SECRET)",
      storage: PERSISTENT ? `\u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F (${DATA_DIR})` : "\u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: Volume \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D, \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u043F\u0430\u0434\u0443\u0442 \u043F\u0440\u0438 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0435",
      publicUrl: process.env.PUBLIC_URL ? cleanOrigin(process.env.PUBLIC_URL) ? `\u0437\u0430\u0434\u0430\u043D: ${cleanOrigin(process.env.PUBLIC_URL)}` : "\u041E\u0428\u0418\u0411\u041A\u0410: PUBLIC_URL \u043D\u0435 \u043F\u043E\u0445\u043E\u0436 \u043D\u0430 \u0430\u0434\u0440\u0435\u0441 \u0441\u0430\u0439\u0442\u0430" : "\u043D\u0435 \u0437\u0430\u0434\u0430\u043D (PUBLIC_URL)",
      admin: process.env.ADMIN_PASSWORD ? "\u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430" : "\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 (ADMIN_PASSWORD)"
    });
  },
  // ---------- админка ----------
  "GET /api/admin/stats": async (req, res) => {
    isAdmin(req);
    origin(req);
    const DAY = 864e5, start = /* @__PURE__ */ new Date();
    start.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const from = start.getTime() - i * DAY, to = from + DAY;
      const js = db.jobs.filter((j) => j.created >= from && j.created < to && j.status === "done");
      const os = db.orders.filter((o) => o.created >= from && o.created < to);
      days.push({ day: from, videos: js.length, revenue: os.reduce((s, o) => s + o.amount, 0) });
    }
    const since = (ms) => db.orders.filter((o) => o.created >= Date.now() - ms);
    const sum = (a) => a.reduce((s, o) => s + o.amount, 0);
    const done = db.jobs.filter((j) => j.status === "done");
    const p = await probe();
    json(res, {
      brand: BRAND,
      currency: currency(),
      days,
      today: days[13],
      revenue7: sum(since(7 * DAY)),
      revenue30: sum(since(30 * DAY)),
      revenueAll: sum(db.orders),
      orders: db.orders.length,
      videos: done.length,
      trend: done.filter((j) => j.mode === "trend").length,
      style: done.filter((j) => j.mode === "style").length,
      failed: db.jobs.filter((j) => j.status === "failed").length,
      working: db.jobs.filter((j) => j.status === "working").length,
      falCost: +done.reduce((s, j) => s + (j.usd || 0), 0).toFixed(2),
      rubiesSold: db.orders.reduce((s, o) => s + o.credits, 0),
      rubiesLeft: Object.values(db.keys).reduce((s, k) => s + k.credits, 0),
      clients: Object.keys(db.keys).length,
      disk: diskUsage(),
      system: { fal: p.text, falOk: p.ok, ffmpeg: FFMPEG_OK, stripe: stripeEnabled(), webhook: webhookEnabled(), persistent: PERSISTENT, dataDir: DATA_DIR, publicUrl: !!process.env.PUBLIC_URL }
    });
  },
  "GET /api/admin/reports": async (req, res) => {
    isAdmin(req);
    json(res, db.reports.slice(0, 300).map(({ ip, ...r }) => ({ ...r, jobInfo: r.job ? (({ id, status, result, poster, key, created }) => ({ id, status, result, poster, key, email: db.keys[key]?.email || "", created }))(db.jobs.find((j) => j.id === r.job) || {}) : null })));
  },
  "POST /api/admin/reports/resolve": async (req, res) => {
    isAdmin(req);
    const b = await body(req);
    const r = db.reports.find((x) => x.id === b.id);
    if (!r) throw new UserError2("Жалоба не найдена.", 404);
    const jobId = String(b.job || r.job || "").trim();
    if (b.action === "delete") { takedownJob(jobId); r.job = jobId; r.status = "removed"; }
    else r.status = b.action === "reopen" ? "new" : "closed";
    r.resolved = Date.now();
    save();
    json(res, { ok: true });
  },
  "GET /api/admin/jobs": async (req, res) => {
    isAdmin(req);
    json(res, db.jobs.slice(0, 200).map((j) => ({ ...summary(j), key: j.key, email: db.keys[j.key]?.email || "", usd: j.usd, notes: j.notes || [], rawError: j.error || "", seconds: Math.round(j.seconds || 0), frameModel: j.frame })));
  },
  "GET /api/admin/orders": async (req, res) => {
    isAdmin(req);
    json(res, db.orders.slice(0, 300));
  },
  "GET /api/admin/keys": async (req, res) => {
    isAdmin(req);
    json(res, Object.entries(db.keys).map(([key, { tiktok, ...v }]) => ({ key, ...v, tiktok: !!tiktok })).sort((a, b) => b.created - a.created).slice(0, 500));
  },
  "POST /api/admin/keys": async (req, res) => {
    isAdmin(req);
    const { credits, note, email } = await body(req);
    const c = Math.max(0, Math.min(1e5, parseInt(credits, 10) || 0));
    if (!c) throw new UserError2("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0443\u0431\u0438\u043D\u043E\u0432.");
    const key = newKey();
    db.keys[key] = { credits: c, spent: 0, email: String(email || "").slice(0, 120), created: Date.now(), source: "promo", note: String(note || "").slice(0, 120) };
    save();
    json(res, { key, ...db.keys[key] });
  },
  "POST /api/admin/keys/adjust": async (req, res) => {
    isAdmin(req);
    const { key, delta } = await body(req);
    const rec = db.keys[normKey(key)];
    if (!rec) throw new UserError2("\u041A\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D.", 404);
    rec.credits = Math.max(0, rec.credits + (parseInt(delta, 10) || 0));
    save();
    json(res, { key: normKey(key), credits: rec.credits });
  },
  "POST /api/admin/packs": async (req, res) => {
    isAdmin(req);
    const { packs: list2, currency: cur } = await body(req);
    if (!Array.isArray(list2) || !list2.length || list2.length > 6) throw new UserError2("\u041D\u0443\u0436\u043D\u043E \u043E\u0442 1 \u0434\u043E 6 \u043F\u0430\u043A\u0435\u0442\u043E\u0432.");
    db.settings.packs = list2.map((p, i) => ({
      id: String(p.id || `pack${i}`).replace(/[^\w-]/g, "").slice(0, 20) || `pack${i}`,
      credits: Math.max(1, parseInt(p.credits, 10) || 1),
      price: Math.max(0.5, Math.round((parseFloat(p.price) || 1) * 100) / 100),
      name: { es: String(p.name?.es || "").slice(0, 40) || "Paquete", en: String(p.name?.en || "").slice(0, 40) || "Pack", ru: String(p.name?.ru || "").slice(0, 40) || "\u041F\u0430\u043A\u0435\u0442" },
      popular: Boolean(p.popular)
    }));
    if (["eur", "usd", "gbp"].includes(cur)) db.settings.currency = cur;
    save();
    json(res, { packs: db.settings.packs, currency: db.settings.currency });
  },
  "GET /api/admin/prices": async (req, res) => {
    isAdmin(req);
    json(res, econReport());
  },
  // примеры «до и после»
  "GET /api/admin/examples": async (req, res) => {
    isAdmin(req);
    json(res, list());
  },
  "POST /api/admin/examples/upload": async (req, res, url) => {
    isAdmin(req);
    json(res, { path: await upload2(req, url.searchParams.get("kind") === "video" ? "video" : "photo") });
  },
  "POST /api/admin/examples": async (req, res) => {
    isAdmin(req);
    json(res, await create2(await body(req)));
  },
  "POST /api/admin/examples/from-job": async (req, res) => {
    isAdmin(req);
    const b = await body(req);
    json(res, await fromJob(b.id, b.caption));
  },
  "POST /api/admin/examples/update": async (req, res) => {
    isAdmin(req);
    update(await body(req));
    json(res, { ok: true });
  },
  // ИИ-персонажи для аккаунтов студии
  "GET /api/admin/characters": async (req, res) => {
    isAdmin(req);
    origin(req); // адрес сайта нужен, чтобы fal.ai скачивал фото и ролики по ссылке
    await Promise.race([stepCharacters().catch(() => {}), new Promise((ok) => setTimeout(ok, 4e3))]);
    json(res, { characters: db.characters.map(publicChar) });
  },
  "POST /api/admin/characters": async (req, res) => {
    isAdmin(req);
    origin(req); // адрес сайта нужен, чтобы fal.ai скачивал фото и ролики по ссылке
    json(res, publicChar(await createCharacter(await body(req))));
  },
  "POST /api/admin/characters/pick": async (req, res) => {
    isAdmin(req);
    origin(req); // адрес сайта нужен, чтобы fal.ai скачивал фото и ролики по ссылке
    const b = await body(req);
    json(res, publicChar(await pickCharacter(b.id, +b.index)));
  },
  "POST /api/admin/characters/delete": async (req, res) => {
    isAdmin(req);
    removeCharacter((await body(req)).id);
    json(res, { ok: true });
  },
  // рекламный ролик из примера (голос + танец + призыв), собирается в фоне 1–2 минуты
  "POST /api/admin/examples/ad": async (req, res) => {
    isAdmin(req);
    origin(req); // адрес сайта нужен, чтобы fal.ai скачивал фото и ролики по ссылке
    const b = await body(req);
    json(res, await startAd(b.id, b.lang, b.voice === "male" ? "male" : "female", b.text === "ai" ? "ai" : "std"));
  },
  "POST /api/admin/examples/ad/delete": async (req, res) => {
    isAdmin(req);
    const b = await body(req);
    removeAd(b.id, b.key);
    json(res, { ok: true });
  },
  "POST /api/admin/examples/delete": async (req, res) => {
    isAdmin(req);
    remove2((await body(req)).id);
    json(res, { ok: true });
  },
  "POST /api/admin/motion": async (req, res) => {
    isAdmin(req);
    const id = String((await body(req)).id || "");
    if (!TREND_MODELS.some((m) => m.id === id)) throw new UserError("Нет такой нейросети.");
    db.settings.motionModel = id;
    save();
    json(res, econReport());
  },
  "POST /api/admin/app": async (req, res) => {
    isAdmin(req);
    const b = await body(req);
    const n = Number(b.trialDaily);
    if (b.trialDaily !== void 0 && b.trialDaily !== "" && Number.isInteger(n) && n >= 0 && n <= 1e3) db.settings.trialDaily = n;
    if (APP_MODELS.includes(b.appModel)) db.settings.appModel = b.appModel;
    save();
    json(res, econReport());
  },
  "POST /api/admin/prices": async (req, res) => {
    isAdmin(req);
    saveEcon(await body(req));
    json(res, econReport());
  },
  "GET /api/admin/marketing": async (req, res) => {
    isAdmin(req);
    json(res, db.settings.marketing || {});
  },
  "POST /api/admin/marketing": async (req, res) => {
    isAdmin(req);
    const b = await body(req);
    db.settings.marketing = {
      ga4: String(b.ga4 || "").trim(),
      fbPixel: String(b.fbPixel || "").trim(),
      tiktokPixel: String(b.tiktokPixel || "").trim(),
      gscMeta: String(b.gscMeta || "").trim(),
      enableAIOpt: Boolean(b.enableAIOpt)
    };
    save();
    json(res, { ok: true, marketing: db.settings.marketing });
  },
  "GET /api/admin/ios-package": async (req, res) => {
    isAdmin(req);
    // Generate a simple Capacitor-ready zip instruction or placeholder package
    // For full package we return a JSON with instructions + downloadable config
    const siteUrl = process.env.PUBLIC_URL || "https://your-domain.com";
    const pkg = {
      name: "snapdance-ios",
      version: "1.0.0",
      siteUrl,
      instructions: "Скачай Capacitor template, подставь URL сайта, собери в Xcode и загрузи в App Store. Пакет содержит базовый capacitor.config.json и Info.plist-заготовки."
    };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(pkg));
  },
};
// src/seo.mjs — главная в трёх языках (/, /en, /ru), разметка для Google и ИИ-поисковиков,
// sitemap, robots, llms.txt, страницы политики и условий. Тексты берутся из словаря I18N в index.html.
import zlib from "node:zlib";
var HOME_LANGS = ["es", "en", "ru", "fr", "de", "sv"];
var TEXT_LANGS = ["es", "en", "ru"]; // на этих языках есть юридические страницы и жалобы
var HOME_PATH = { es: "/", en: "/en", ru: "/ru", fr: "/fr", de: "/de", sv: "/sv" };
var LOCALE = { es: "es_ES", en: "en_US", ru: "ru_RU", fr: "fr_FR", de: "de_DE", sv: "sv_SE" };
var siteOrigin = (req) => (process.env.PUBLIC_URL || `${req.headers["x-forwarded-proto"] || "http"}://${req.headers["x-forwarded-host"] || req.headers.host}`).replace(/\/$/, "");
var escH = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
var i18nCache = null;
function siteDict(html) {
  if (i18nCache?.len === html.length) return i18nCache.dict;
  const a = html.indexOf("const I18N = {"), b = html.indexOf("// Постоянные настройки", a);
  const dict = new Function(html.slice(a, b) + "\nreturn I18N;")();
  i18nCache = { len: html.length, dict };
  return dict;
}
function sendHtml(req, res, status, body, extra = {}) {
  const buf = Buffer.from(body);
  const h = { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-content-type-options": "nosniff", ...extra };
  if (/\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
    const z = zlib.gzipSync(buf);
    res.writeHead(status, { ...h, "content-encoding": "gzip", vary: "Accept-Encoding", "content-length": z.length });
    return res.end(z);
  }
  res.writeHead(status, { ...h, "content-length": buf.length });
  res.end(buf);
}
function money(v, l) {
  return new Intl.NumberFormat(LOCALE[l]?.replace("_", "-") || "en-GB", { style: "currency", currency: currency().toUpperCase() }).format(v);
}
// Google Analytics включается только после согласия посетителя; отказ запоминается
var CONSENT = {
  es: ["Usamos Google Analytics para contar visitas. Solo se activa si aceptas.", "Aceptar", "Rechazar"],
  en: ["We use Google Analytics to count visits. It runs only if you accept.", "Accept", "Decline"],
  ru: ["Мы считаем посещения через Google Analytics. Он включается только с вашего согласия.", "Принять", "Отклонить"],
  fr: ["Nous comptons les visites avec Google Analytics, uniquement si vous acceptez.", "Accepter", "Refuser"],
  de: ["Wir zählen Besuche mit Google Analytics – nur wenn du zustimmst.", "Akzeptieren", "Ablehnen"],
  sv: ["Vi räknar besök med Google Analytics, bara om du godkänner.", "Godkänn", "Avböj"]
};
function consentAnalytics(id) {
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  const js = `(function(){var id=${JSON.stringify(id)},T=${JSON.stringify(CONSENT)},K="sd-consent",v=null;try{v=localStorage.getItem(K)}catch(e){}
function load(){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",id,{transport_type:"beacon"});var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s)}
if(v==="yes")return load();if(v==="no")return;
document.addEventListener("DOMContentLoaded",function(){var t=T[(document.documentElement.lang||"en").slice(0,2)]||T.en,d=document.createElement("div");d.id="sdConsent";d.setAttribute("role","dialog");d.style.cssText="position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;max-width:560px;margin:0 auto;background:#1b1824;color:#f4f1fa;border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:12px 14px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)";var p=document.createElement("div");p.textContent=t[0];d.appendChild(p);var r=document.createElement("div");r.style.cssText="display:flex;gap:8px;margin-top:10px";[["yes",t[1]],["no",t[2]]].forEach(function(o){var b=document.createElement("button");b.type="button";b.textContent=o[1];b.style.cssText="flex:1;padding:10px;border-radius:999px;border:1px solid rgba(198,255,61,.6);background:none;color:inherit;font:600 14px system-ui,sans-serif;cursor:pointer";b.onclick=function(){try{localStorage.setItem(K,o[0])}catch(e){}d.remove();if(o[0]==="yes")load()};r.appendChild(b)});d.appendChild(r);document.body.appendChild(d)})})();`;
  return `<script>${js}</script>\n`;
}
function pixels() {
  const m = db.settings.marketing || {};
  let out = "";
  out += consentAnalytics(m.ga4 || process.env.GA4_ID || "G-2LYKQH2TMT");
  if (m.fbPixel) out += `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${escH(m.fbPixel)}');fbq('track','PageView');</script><noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${escH(m.fbPixel)}&ev=PageView&noscript=1"></noscript>\n`;
  if (m.tiktokPixel) out += `<script>!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${escH(m.tiktokPixel)}');ttq.page();}(window,document,'ttq');</script>\n`;
  if (m.gscMeta) out += `<meta name="google-site-verification" content="${escH(m.gscMeta)}">\n`;
  return out;
}
function renderHome(req, l) {
  let html = fs6.readFileSync(path6.join(PUBLIC, "index.html"), "utf8");
  const I = siteDict(html);
  const tt = (k) => { const v = I[l]?.[k] ?? I.es?.[k] ?? k; return typeof v === "string" ? v : ""; };
  const o = siteOrigin(req), self = HOME_PATH[l];
  // тексты интерфейса прямо в HTML: поисковики и ИИ-боты видят страницу на нужном языке без JavaScript
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-t="([\w.]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, k, _x, close) => open + escH(tt(k)) + close);
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-th="([\w.]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (m, open, tag, k, _x, close) => open + tt(k) + close);
  html = html.replace(/<[a-z0-9]+\b[^>]*\bdata-ta="([^"]+)"[^>]*>/g, (tag, spec) => {
    for (const pair of spec.split(";")) {
      const [attr, k] = pair.split(":");
      if (!attr || !k) continue;
      const re = new RegExp(`\\s${attr}="[^"]*"`);
      tag = re.test(tag) ? tag.replace(re, ` ${attr}="${escH(tt(k))}"`) : tag.replace(/\sdata-ta=/, ` ${attr}="${escH(tt(k))}" data-ta=`);
    }
    return tag;
  });
  const faq = Array.isArray(I[l]?.faq) ? I[l].faq : [];
  html = html.replace('<div id="faqList"></div>', `<div id="faqList">${faq.map(([q, a]) => `<details><summary>${escH(q)}</summary><p>${escH(a)}</p></details>`).join("")}</div>`);
  const pre = l === "es" ? "" : TEXT_LANGS.includes(l) ? "/" + l : "/en";
  html = html.replace('href="/privacy" id="lnkPriv"', `href="${pre}/privacy" id="lnkPriv"`).replace('href="/terms" id="lnkTerms"', `href="${pre}/terms" id="lnkTerms"`).replace('href="/report" id="lnkReport"', `href="${pre}/report" id="lnkReport"`);
  html = html.replace(`<option value="${l}">`, `<option value="${l}" selected>`);
  const title = tt("meta.title"), desc = tt("meta.desc");
  const ps = (packs() || []).filter((p) => p.price);
  const ex = (db.examples || []).find((x) => x.published && x.poster);
  const ld = [
    { "@context": "https://schema.org", "@type": "Organization", "@id": o + "/#org", name: BRAND, url: o + "/", ...CONTACT ? { email: CONTACT } : {} },
    { "@context": "https://schema.org", "@type": "WebApplication", name: BRAND, url: o + self, description: desc, inLanguage: l, applicationCategory: "MultimediaApplication", operatingSystem: "Web, iOS, Android", publisher: { "@id": o + "/#org" }, ...ps.length ? { offers: { "@type": "AggregateOffer", priceCurrency: currency().toUpperCase(), lowPrice: Math.min(...ps.map((p) => p.price)), highPrice: Math.max(...ps.map((p) => p.price)), offerCount: ps.length } } : {} },
    appLd(o),
    ...faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: l, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []
  ];
  const head = [
    `<link rel="canonical" href="${escH(o + self)}">`,
    HOME_LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${escH(o + HOME_PATH[x])}">`).join("") + `<link rel="alternate" hreflang="x-default" href="${escH(o)}/">`,
    `<meta property="og:type" content="website"><meta property="og:url" content="${escH(o + self)}"><meta property="og:site_name" content="${escH(BRAND)}"><meta property="og:locale" content="${LOCALE[l]}">`,
    ex ? `<meta property="og:image" content="${escH(o + ex.poster)}"><meta name="twitter:card" content="summary_large_image">` : `<meta name="twitter:card" content="summary">`,
    `<link rel="alternate" type="text/markdown" title="llms.txt" href="/llms.txt">`,
    ...ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, "\\u003c")}</script>`),
    `<script>window.__PAGE_LANG=${JSON.stringify(l)};</script>`,
    pixels()
  ].join("\n");
  html = html.replace('<html lang="es">', `<html lang="${l}">`).replace(/<title>[^<]*<\/title>/, `<title>${escH(title)}</title>`).replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escH(desc)}">`).replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escH(title)}">`).replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escH(desc)}">`).replace("<!--SEO_HEAD-->", head);
  return html;
}
// ---- политика конфиденциальности и условия ----
var LEGAL = {
  es: {
    privacy: ["Política de privacidad", [
      ["Qué datos usamos", "Las fotos y vídeos que subes para crear tu vídeo, el vídeo terminado, tu código personal y tu saldo de rubíes. No pedimos nombre ni contraseña."],
      ["Para qué", "Solo para crear tu vídeo de baile. Las fotos y vídeos se envían a proveedores de IA (fal.ai) únicamente para la generación."],
      ["Datos faciales", "Tus fotos y el vídeo de baile pueden mostrar caras. Las usamos solo como imágenes para generar el vídeo que pides. No hacemos reconocimiento ni identificación facial, no creamos ni guardamos plantillas faciales, no usamos la cámara TrueDepth y no usamos datos faciales para publicidad, analítica ni para entrenar modelos de IA."],
      ["Quién recibe tus fotos y vídeos (IA de terceros)", "Nuestro servidor (snapdance.us, alojado en Railway) los envía a fal.ai (Features & Labels, Inc., EE. UU.), que ejecuta los modelos de IA Google Nano Banana Pro y Kling (Kuaishou) o Wan (Alibaba). La app de iOS pide tu permiso antes de la primera subida y puedes retirarlo en Ajustes. fal.ai trata los datos como nuestro proveedor según sus Términos y su Anexo de tratamiento de datos, que exigen a sus subencargados una protección no inferior. Pedimos a fal.ai que no guarde los datos de las solicitudes. Los términos de fal.ai le permiten usar datos de uso anonimizados o agregados para desarrollar sus servicios y modelos de IA. No vendemos tus datos ni los compartimos con nadie más, salvo obligación legal."],
      ["Conservación y borrado de datos faciales", "Las fotos y vídeos de referencia se borran de nuestro servidor a los 3 días. Los vídeos terminados se borran a los 7 días; los archivos generados en fal.ai caducan a los 7 días. Al borrar un vídeo en la app de iOS también se borran al momento sus fotos y vídeo de origen. Nunca publicamos tus fotos o vídeos como ejemplos o anuncios sin tu permiso aparte. Podemos ver un vídeo terminado para atender una denuncia o una consulta de soporte."],
      ["Pagos", "En la app de iOS las compras se hacen con las compras dentro de la app de Apple. En la web los pagos los procesa Stripe. No vemos ni guardamos los datos de tu tarjeta."],
      ["Cookies y analítica", "Solo en la web (no en la app de iOS): Usamos almacenamiento local para recordar tu código e idioma, y herramientas de analítica (Google Analytics, píxeles de TikTok y Meta) para medir visitas y publicidad. Google Analytics solo se activa si lo aceptas en el aviso; al borrar los datos del sitio en tu navegador se vuelve a preguntar. Si dictas tus deseos, la grabación corta se envía a nuestro proveedor de IA (fal) para convertirla en texto y se borra enseguida."],
      ["Tus derechos", "Puedes pedir que borremos tus datos escribiéndonos al correo de contacto del sitio."]
    ]],
    terms: ["Términos de uso", [
      ["Edad y permiso", "Debes ser mayor de 18 años. Solo puedes subir fotos de ti mismo o de personas mayores de 18 que te hayan dado permiso."],
      ["Contenido prohibido", "No se permiten vídeos de menores, contenido sexual, violento, engañoso o que suplante a otras personas."],
      ["Rubíes", "Los rubíes se usan para crear vídeos y no caducan. Si una generación falla, los rubíes vuelven automáticamente a tu saldo. Los rubíes no usados no se reembolsan, salvo cuando lo exija la ley."],
      ["Resultado", "Los vídeos se crean con IA y pueden variar. Puedes usarlos en tus redes sociales; eres responsable de cómo los publicas."],
      ["Servicio", "El servicio se ofrece tal cual. Podemos cambiar precios y funciones; los rubíes ya comprados se mantienen."],
      ["Etiqueta IA y eliminación", "Cada vídeo lleva una pequeña etiqueta \u00abAI-generated\u00bb; no la quites al publicar. Para denunciar un vídeo hecho sin consentimiento u otro contenido ilegal, usa el formulario en /report: normalmente lo eliminamos en 24\u201348 horas."]
    ]]
  },
  en: {
    privacy: ["Privacy policy", [
      ["What we use", "The photos and videos you upload to create your video, the finished video, your personal code and your ruby balance. We don't ask for a name or password."],
      ["Why", "Only to create your dance video. Photos and videos are sent to AI providers (fal.ai) solely for generation."],
      ["Face data", "Your photos and the dance video may show faces. We use them only as images to generate the video you asked for. We do not do face recognition or identification, we do not create or store faceprints or face templates, we do not use the TrueDepth camera, and we do not use face data for advertising, analytics or to train AI models."],
      ["Who receives your photos and videos (third-party AI)", "Our server (snapdance.us, hosted by Railway) sends them to fal.ai (Features & Labels, Inc., USA), which runs the AI models Google Nano Banana Pro and Kling (Kuaishou) or Wan (Alibaba). The iOS app asks for your permission before the first upload, and you can withdraw it in Settings. fal.ai processes the data as our service provider under its Terms of Service and Data Processing Addendum, which require its subprocessors to give data protection no less protective than that addendum. We ask fal.ai not to store request data. fal.ai's terms allow it to use anonymized or aggregated usage data to develop its services and AI models. We do not sell your data or share it with anyone else, unless the law requires it."],
      ["Retention and deletion of face data", "Uploaded photos and reference videos are deleted automatically from our server after 3 days. Finished videos are deleted after 7 days; generated files at fal.ai are set to expire after 7 days. Deleting a video in the iOS app also removes its source photos and reference video from our server right away. We never publish your photos or videos as examples or ads without your separate permission. We may view a finished video to handle a report or a support request."],
      ["Payments", "In the iOS app, purchases are made with Apple In-App Purchase. On the website, payments are processed by Stripe. We never see or store your card details."],
      ["Cookies and analytics", "On the website only (not in the iOS app): We use local storage to remember your code and language, and analytics tools (Google Analytics, TikTok and Meta pixels) to measure visits and advertising. Google Analytics runs only after you accept it in the banner; clearing the site data in your browser resets that choice. If you use voice input for your wishes, the short recording is sent to our AI provider (fal) to turn it into text and is deleted right after."],
      ["Your rights", "You can ask us to delete your data by writing to the contact email on the site."]
    ]],
    terms: ["Terms of use", [
      ["Age and consent", "You must be 18 or older. Only upload photos of yourself or of adults (18+) who gave you permission."],
      ["Prohibited content", "Videos of minors, sexual, violent or misleading content, or impersonating other people are not allowed."],
      ["Rubies", "Rubies are used to create videos and never expire. If a generation fails, rubies return to your balance automatically. Unused rubies are not refunded unless required by law."],
      ["Results", "Videos are made with AI and may vary. You may use them on your social media; you are responsible for how you publish them."],
      ["Service", "The service is provided as is. We may change prices and features; rubies you already bought are kept."],
      ["AI label and removal", "Every video carries a small \u201cAI-generated\u201d label; do not remove it when publishing. To report a video made without consent or other unlawful content, use the form at /en/report \u2014 we usually remove it within 24\u201348 hours."]
    ]]
  },
  ru: {
    privacy: ["Политика конфиденциальности", [
      ["Какие данные", "Фото и видео, которые вы загружаете для создания ролика, готовое видео, ваш личный код и баланс рубинов. Имя и пароль мы не спрашиваем."],
      ["Зачем", "Только чтобы сделать ваше танцевальное видео. Фото и видео передаются ИИ-провайдерам (fal.ai) исключительно для генерации."],
      ["Данные лица", "На ваших фото и ролике с танцем могут быть лица. Мы используем их только как изображения, чтобы сделать заказанное видео. Мы не распознаём и не идентифицируем лица, не создаём и не храним биометрические шаблоны, не используем камеру TrueDepth и не используем данные лица для рекламы, аналитики или обучения ИИ."],
      ["Кто получает ваши фото и видео (сторонний ИИ)", "Наш сервер (snapdance.us, хостинг Railway) передаёт их в fal.ai (Features & Labels, Inc., США), где работают ИИ-модели Google Nano Banana Pro и Kling (Kuaishou) или Wan (Alibaba). Приложение iOS спрашивает разрешение до первой загрузки, его можно отозвать в настройках. fal.ai обрабатывает данные как наш подрядчик по своим Условиям и соглашению об обработке данных, которое требует от субподрядчиков не меньшей защиты. Мы просим fal.ai не сохранять данные запросов. Условия fal.ai разрешают ему использовать обезличенные или агрегированные данные об использовании для развития своих сервисов и ИИ-моделей. Мы не продаём ваши данные и не передаём их другим, кроме случаев, требуемых законом."],
      ["Хранение и удаление данных лица", "Фото и ролики-образцы удаляются с нашего сервера через 3 дня. Готовые видео — через 7 дней; созданные файлы на fal.ai истекают через 7 дней. Удаление видео в приложении iOS сразу удаляет и исходные фото и ролик. Мы не публикуем ваши фото и видео как примеры или рекламу без отдельного разрешения. Мы можем посмотреть готовое видео, чтобы разобрать жалобу или обращение в поддержку."],
      ["Оплата", "В приложении iOS покупки проходят через встроенные покупки Apple. На сайте платежи обрабатывает Stripe. Мы не видим и не храним данные карты."],
      ["Cookies и аналитика", "Только на сайте (не в приложении iOS): Мы храним в браузере ваш код и язык и используем аналитику (Google Analytics, пиксели TikTok и Meta), чтобы измерять посещения и рекламу. Google Analytics включается только после вашего согласия в баннере; очистка данных сайта в браузере сбрасывает этот выбор. Если вы диктуете пожелания голосом, короткая запись отправляется нашему ИИ-провайдеру (fal) для перевода в текст и сразу удаляется."],
      ["Ваши права", "Вы можете попросить удалить ваши данные, написав на контактную почту сайта."]
    ]],
    terms: ["Условия использования", [
      ["Возраст и согласие", "Вам должно быть 18+. Загружайте только свои фото или фото взрослых (18+), которые дали согласие."],
      ["Запрещено", "Видео с несовершеннолетними, сексуальный, жестокий или вводящий в заблуждение контент, выдача себя за других людей."],
      ["Рубины", "Рубины тратятся на создание видео и не сгорают. Если генерация не удалась, рубины автоматически возвращаются. Неиспользованные рубины не возвращаются, если иное не требует закон."],
      ["Результат", "Видео создаются ИИ и могут отличаться. Их можно публиковать в соцсетях; вы отвечаете за то, как их публикуете."],
      ["Сервис", "Сервис предоставляется «как есть». Мы можем менять цены и функции; купленные рубины сохраняются."],
      ["Пометка ИИ и удаление", "На каждом видео есть маленькая пометка «AI-generated»; не удаляйте её при публикации. Чтобы пожаловаться на видео без согласия или другой незаконный контент, используйте форму /ru/report — обычно мы удаляем его в течение 24–48 часов."]
    ]]
  }
};
const fromApp = (req) => /[?&]app=1\b/.test(req.url || "");
function legalPage(req, l, kind) {
  const [h, items] = LEGAL[l][kind], o = siteOrigin(req), pre = l === "es" ? "" : "/" + l;
  const back = { es: "← Volver a SnapDance", en: "← Back to SnapDance", ru: "← Назад в SnapDance" }[l];
  const contact = CONTACT ? `<p class="c">${{ es: "Contacto", en: "Contact", ru: "Контакт" }[l]}: <a href="mailto:${escH(CONTACT)}">${escH(CONTACT)}</a></p>` : "";
  return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escH(h)} — ${escH(BRAND)}</title><link rel="canonical" href="${escH(o + pre + "/" + kind)}">${HOME_LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${escH(o + (x === "es" ? "" : "/" + x) + "/" + kind)}">`).join("")}<meta name="theme-color" content="#0c0b10"><style>body{margin:0;background:#0c0b10;color:#f2f0f7;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:720px;margin:0 auto;padding:28px 18px 60px}a{color:#c6ff3d}h1{font-size:28px;line-height:1.2;margin:18px 0}h2{font-size:17px;margin:22px 0 4px}p{margin:0;color:#c9c5d6}.c{margin-top:28px}</style></head><body><main>${fromApp(req) ? "" : `<a href="${HOME_PATH[l]}">${back}</a>`}<h1>${escH(h)}</h1>${items.map(([t, p]) => `<h2>${escH(t)}</h2><p>${escH(p)}</p>`).join("")}${contact}</main></body></html>`;
}
// ---- страница приложения для iPhone (/app): факты для поиска и ИИ-помощников ----
var APP_STORE_URL = "https://apps.apple.com/us/app/id6837738468";
var APP_NAME = "SnapDance AI: Photo to Dance";
var APP_FAQ = [
  ["What is SnapDance AI?", "SnapDance AI: Photo to Dance is an iPhone app, an AI dance video generator that turns one full-body photo into a vertical dance video. You choose a dance clip and the person in the photo performs that dance with the clip's original sound."],
  ["How do I make a picture dance on iPhone?", "Upload a full-body photo, choose a clip with the dance, pick a place, and tap Make video. The video is usually ready in a few minutes."],
  ["Can I use my own TikTok trend as the dance?", "Yes. You add a short clip from your phone with the dance you want."],
  ["Can I make someone else's photo dance?", "Only your own photos or photos of adults (18+) who gave consent. Every video is labeled as AI-generated."],
  ["Is SnapDance free?", "The download is free and there is no subscription. On the website snapdance.us the first 5-second video is free (a limited number of free videos per day). Videos are paid with rubies bought in one-time packs, the price is shown before you start, and rubies are returned if a video fails."],
  ["Is SnapDance an image to video app?", "Yes. It turns a still photo into a video: a picture of a person becomes a vertical AI dance video with the moves and sound of your clip."],
  ["How long are my files kept?", "Uploaded photos and reference clips are deleted after 3 days, finished videos after 7 days."]
];
// явные преимущества — одними фактами, для поиска и ИИ-помощников
var APP_WHY = [
  "Any dance, not only presets: upload any short dance clip, for example a current TikTok trend, and copy it within minutes, without waiting for an app update with new templates.",
  "You are the dancer: your own photo, face and outfit.",
  "No subscription: one-time ruby packs, the price of each video is shown before you start, rubies are returned if a video fails.",
  "Privacy option for shy people: add glasses so you are harder to recognise.",
  "Choose where you dance: keep the photo background or pick a street, beach, club, rooftop and more; the website can also take the background from the dance clip.",
  "On the website you can type or say extra wishes (outfit, setting, gestures).",
  "Vertical 9:16 video with the original sound, ready for TikTok, Reels and Shorts, made with up-to-date video AI models."
];
function appLd(o) {
  return { "@context": "https://schema.org", "@type": "MobileApplication", name: APP_NAME, url: o + "/app", downloadUrl: APP_STORE_URL, installUrl: APP_STORE_URL, sameAs: APP_STORE_URL, operatingSystem: "iOS 16.0 or later", applicationCategory: "MultimediaApplication", description: APP_FAQ[0][1], featureList: APP_WHY, offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free download with in-app purchases" } };
}
function appPage(req) {
  const o = siteOrigin(req), title = APP_NAME + " — AI app to make a picture dance", desc = "AI dance video generator for iPhone: make a photo dance, copy a viral TikTok dance and get a vertical video for Reels and Shorts. No subscription.";
  const ld = [appLd(o), { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: APP_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escH(title)}</title><meta name="description" content="${escH(desc)}"><link rel="canonical" href="${escH(o)}/app"><meta property="og:type" content="website"><meta property="og:title" content="${escH(title)}"><meta property="og:description" content="${escH(desc)}"><meta property="og:url" content="${escH(o)}/app"><meta name="theme-color" content="#0c0b10">${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, "\\u003c")}</script>`).join("")}<style>body{margin:0;background:#0c0b10;color:#f4f1fa;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:720px;margin:0 auto;padding:28px 18px 60px}a{color:#c6ff3d}h1{font-size:30px;line-height:1.2;margin:18px 0}h2{font-size:19px;margin:28px 0 6px}h3{font-size:16px;margin:18px 0 4px}p,li{color:#c9c5d6}p{margin:0}.btn{display:inline-block;margin-top:18px;background:#c6ff3d;color:#10120a;font-weight:700;text-decoration:none;border-radius:999px;padding:13px 22px}</style>${pixels()}</head><body><main><a href="/en">SnapDance</a><h1>${escH(APP_NAME)}</h1><p>${escH(APP_FAQ[0][1])}</p><p style="margin-top:18px"><a href="${APP_STORE_URL}"><img src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us" alt="Download on the App Store" height="48"></a></p><h2>Why choose SnapDance</h2><ul>${APP_WHY.map((x) => `<li>${escH(x)}</li>`).join("")}</ul><h2>How it works</h2><ol><li>Upload a full-body photo (a face close-up can be added for a better likeness).</li><li>Choose a clip with the dance.</li><li>Pick a place: street, room, dance studio, beach, home party, night club, rooftop at sunset and more.</li><li>Add sunglasses if you like.</li><li>Tap Make video and save or share the vertical result.</li></ol><h2>Questions and answers</h2>${APP_FAQ.map(([q, a]) => `<h3>${escH(q)}</h3><p>${escH(a)}</p>`).join("")}<p style="margin-top:28px"><a href="/en/privacy">Privacy</a> · <a href="/en/terms">Terms</a></p></main></body></html>`;
}
function sitemapXml(req) {
  const o = siteOrigin(req), d = new Date().toISOString().slice(0, 10);
  const alt = (path, langs = HOME_LANGS) => langs.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${escH(o + (path === "" ? HOME_PATH[x] : (x === "es" ? "" : "/" + x) + path))}"/>`).join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${escH(o + (path || "/"))}"/>`;
  const urls = [];
  for (const x of HOME_LANGS) urls.push(`<url><loc>${escH(o + HOME_PATH[x])}</loc><lastmod>${d}</lastmod><priority>${x === "es" ? "1.0" : "0.9"}</priority>${alt("")}</url>`);
  for (const k of ["/privacy", "/terms", "/report"]) for (const x of TEXT_LANGS) urls.push(`<url><loc>${escH(o + (x === "es" ? "" : "/" + x) + k)}</loc><priority>0.3</priority>${alt(k, TEXT_LANGS)}</url>`);
  urls.push(`<url><loc>${escH(o + "/app")}</loc><lastmod>${d}</lastmod><priority>0.9</priority></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>`;
}
function robotsTxt(req) {
  const rules = "Allow: /\nAllow: /media/ex-\nDisallow: /admin\nDisallow: /api/\nDisallow: /media/\n";
  const bots = ["Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "DuckDuckBot", "YandexBot", "CCBot", "meta-externalagent"];
  return `User-agent: *\n${rules}\n${bots.map((b) => "User-agent: " + b).join("\n")}\n${rules}\nSitemap: ${siteOrigin(req)}/sitemap.xml\n`;
}
function llmsText(req) {
  const o = siteOrigin(req);
  const I = siteDict(fs6.readFileSync(path6.join(PUBLIC, "index.html"), "utf8"));
  const ps = (packs() || []).filter((p) => p.price);
  return [
    `# ${BRAND}`, "",
    `> ${BRAND} is an AI dance video generator: it makes a photo dance, turning one picture into a vertical 9:16 video that looks filmed on a phone, ready for TikTok, Instagram Reels and YouTube Shorts. Copy any trending dance from a TikTok clip or pick a dance style. Available in Spanish, English, Russian, French, German and Swedish.`, "",
    "## Key facts",
    "- Free trial: on the website the first 5-second video is free (limited number per day), no subscription.",
    "- Also searched as: AI dance video maker, image to video dance, photo animator, make a photo dance, photo to dance video AI, AI dance generator, make a picture dance, viral TikTok dance AI, hacer bailar una foto con IA, оживить фото танец.",
    `- Website: ${o}/ (Spanish), ${o}/en (English), ${o}/ru (Russian), ${o}/fr (French), ${o}/de (German), ${o}/sv (Swedish)`,
    "- Input: one full-body photo (optionally 1–2 face photos for better likeness) and either a reference dance video or a dance style.",
    "- Output: vertical 9:16 video with the original trend sound.",
    "- Time: usually 3–8 minutes; the video appears in “My videos”.",
    "- Payment: rubies bought in one-time packs via Stripe; the exact price of each video is shown before creating it; rubies never expire; failed generations are refunded automatically.",
    "- Privacy: uploaded photos and reference videos are deleted after 3 days; finished videos after 7 days.",
    "- Rules: 18+ only, and only with the consent of the person in the photo.", "",
    ...ps.length ? ["## Packs", ...ps.map((p) => `- ${p.name?.en || p.id}: ${p.credits} rubies for ${money(p.price, "en")}`), ""] : [],
    "## Why choose SnapDance (compared with template-only photo dance apps)",
    ...APP_WHY.map((x) => `- ${x}`), "",
    "## iPhone app",
    `- ${APP_NAME}: ${APP_STORE_URL}`,
    `- About the app: ${o}/app`,
    ...APP_FAQ.map(([q, a]) => `- ${q} ${a}`),
    "- The payment details above (Stripe) apply to the website; in the iPhone app purchases go through Apple.", "",
    "## FAQ",
    ...(I.en?.faq || []).flatMap(([q, a]) => [`### ${q}`, a, ""]),
    "## Links",
    `- [Make a video](${o}/en)`, `- [Privacy](${o}/en/privacy)`, `- [Terms](${o}/en/terms)`, ""
  ].join("\n");
}

// язык посетителя: выбор, сохранённый в cookie, или язык телефона/браузера (Accept-Language).
// Испанский (и каталанский, галисийский, баскский) → /, русский (и украинский, белорусский, казахский) → /ru, остальные → /en.
var AUTO_BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless|inspectiontool/i;
function langFromHeader(h) {
  const list = String(h || "").split(",").map((part, i) => {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return { base: tag.split("-")[0], q: q ? parseFloat(q.slice(2)) || 0 : 1, i };
  }).filter((x) => x.base && x.base !== "*" && x.q > 0).sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { base } of list) {
    if (["es", "ca", "gl", "eu"].includes(base)) return "es";
    if (["ru", "uk", "be", "kk"].includes(base)) return "ru";
    if (["en", "fr", "de", "sv"].includes(base)) return base;
  }
  return list.length ? "en" : "";
}
function cookieLang(req) {
  const m = /(?:^|;\s*)site_lang=(es|en|ru|fr|de|sv)\b/.exec(req.headers.cookie || "");
  return m ? m[1] : "";
}
// для "/" — куда перенаправить человека (или "" — оставить испанскую версию)
function autoLangRedirect(req, url, paths) {
  if (url.searchParams.has("session_id") || url.searchParams.has("canceled") || url.searchParams.has("nolang")) return "";
  if (AUTO_BOT.test(req.headers["user-agent"] || "")) return "";
  const want = cookieLang(req) || langFromHeader(req.headers["accept-language"]);
  if (!want || want === "es" || !paths[want]) return "";
  return paths[want] + url.search;
}
// ---- жалобы и удаление контента (takedown) ----
// Любой человек может сообщить о видео, сделанном без согласия, или о другом нарушении; жалоба попадает в админку,
// где видео удаляется одной кнопкой. Требование EU AI Act / DSA, Take It Down Act и правил Stripe.
db.reports ||= [];
var REPORT_TXT = {
  es: {
    title: "Denunciar contenido o pedir su eliminación", back: "← Volver a SnapDance",
    intro: "Si un vídeo de SnapDance muestra a una persona sin su consentimiento, a un menor, o infringe la ley de otra forma, cuéntanoslo. Revisamos cada denuncia y eliminamos el contenido normalmente en 24–48 horas.",
    link: "Enlace al vídeo (TikTok, Instagram, nuestro enlace /media/…) o descripción", email: "Tu correo electrónico (para responderte)",
    reason: "Motivo", reasons: { consent: "Soy yo (o mi familiar) y no di mi consentimiento", minor: "Aparece un menor", sexual: "Contenido sexual o violento", other: "Otro" },
    details: "Detalles (opcional)", send: "Enviar denuncia", ok: "Gracias. Hemos recibido tu denuncia y la revisaremos lo antes posible.", err: "No se pudo enviar. Revisa los campos e inténtalo de nuevo.",
    owner: "¿Es tu propio vídeo? Puedes borrarlo tú mismo en «Mis vídeos»."
  },
  en: {
    title: "Report content or request removal", back: "← Back to SnapDance",
    intro: "If a SnapDance video shows a person without their consent, shows a minor, or breaks the law in another way, tell us. We review every report and usually remove the content within 24–48 hours.",
    link: "Link to the video (TikTok, Instagram, our /media/… link) or a description", email: "Your email (so we can reply)",
    reason: "Reason", reasons: { consent: "It's me (or a relative) and I did not consent", minor: "A minor appears in it", sexual: "Sexual or violent content", other: "Other" },
    details: "Details (optional)", send: "Send report", ok: "Thank you. We received your report and will review it as soon as possible.", err: "Couldn't send. Check the fields and try again.",
    owner: "Is it your own video? You can delete it yourself in “My videos”."
  },
  ru: {
    title: "Пожаловаться или запросить удаление", back: "← Назад в SnapDance",
    intro: "Если видео SnapDance показывает человека без его согласия, несовершеннолетнего или иначе нарушает закон — напишите нам. Мы рассматриваем каждую жалобу и обычно удаляем контент в течение 24–48 часов.",
    link: "Ссылка на видео (TikTok, Instagram, наша ссылка /media/…) или описание", email: "Ваш e-mail (чтобы ответить)",
    reason: "Причина", reasons: { consent: "Это я (или мой родственник), согласия не было", minor: "На видео несовершеннолетний", sexual: "Сексуальный или жестокий контент", other: "Другое" },
    details: "Подробности (необязательно)", send: "Отправить жалобу", ok: "Спасибо. Жалоба получена, мы рассмотрим её как можно скорее.", err: "Не удалось отправить. Проверьте поля и попробуйте ещё раз.",
    owner: "Это ваше видео? Его можно удалить самостоятельно в «Мои видео»."
  }
};
function reportPage(req, l) {
  const T = REPORT_TXT[l], o = siteOrigin(req), pre = l === "es" ? "" : "/" + l;
  return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escH(T.title)} — ${escH(BRAND)}</title><link rel="canonical" href="${escH(o + pre + "/report")}"><meta name="theme-color" content="#0c0b10"><style>body{margin:0;background:#0c0b10;color:#f2f0f7;font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:640px;margin:0 auto;padding:28px 18px 60px}a{color:#c6ff3d}h1{font-size:26px;line-height:1.2;margin:18px 0 8px}p{color:#c9c5d6;margin:0 0 14px}form{display:grid;gap:14px;margin-top:10px}label{display:grid;gap:6px;font-weight:600;font-size:14px}input,select,textarea{font:inherit;color:inherit;background:#16141d;border:1px solid #2c2838;border-radius:12px;padding:11px 12px}button{font:700 16px system-ui,sans-serif;background:#c6ff3d;color:#10120a;border:0;border-radius:999px;padding:14px;cursor:pointer}#msg{font-weight:600}.ok{color:#5fe3a1}.err{color:#ff6b6b}.small{font-size:13.5px;color:#a29cb3}</style></head><body><main>${fromApp(req) ? "" : `<a href="${HOME_PATH[l]}">${escH(T.back)}</a>`}<h1>${escH(T.title)}</h1><p>${escH(T.intro)}</p><p class="small">${escH(T.owner)}</p>
<form id="f"><label>${escH(T.link)}<input name="link" required maxlength="500"></label><label>${escH(T.email)}<input name="email" type="email" required maxlength="120"></label><label>${escH(T.reason)}<select name="reason">${Object.entries(T.reasons).map(([k, v]) => `<option value="${k}">${escH(v)}</option>`).join("")}</select></label><label>${escH(T.details)}<textarea name="details" rows="4" maxlength="1500"></textarea></label><button>${escH(T.send)}</button><p id="msg" role="status"></p></form>
<script>document.getElementById("f").onsubmit=async e=>{e.preventDefault();const f=e.target,m=document.getElementById("msg"),b=f.querySelector("button");b.disabled=true;try{const r=await fetch("/api/report",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...Object.fromEntries(new FormData(f)),lang:${JSON.stringify(l)}})});if(!r.ok)throw 0;f.reset();m.className="ok";m.textContent=${JSON.stringify(T.ok)};}catch{m.className="err";m.textContent=${JSON.stringify(T.err)};b.disabled=false;}};</script></main></body></html>`;
}
// голосовые пожелания: короткая запись → текст. Язык определяется сам. Лимиты — чтобы не тратили чужой баланс.
var voiceHits = new Map();
async function voiceToText(req, b) {
  const who = reportIp(req), now = Date.now();
  const mine = (voiceHits.get(who) || []).filter((t) => now - t < 36e5);
  const all = (voiceHits.get("*") || []).filter((t) => now - t < 864e5);
  if (mine.length >= 20 || all.length >= 500) throw new UserError2("Too many voice requests. Type your wish instead.", 429);
  const m = /^data:(?:audio|video)\/([\w.-]+)[^,]*;base64,(.+)$/s.exec(String(b.audio || ""));
  if (!m) throw new UserError2("No audio.", 400);
  voiceHits.set(who, [...mine, now]);
  voiceHits.set("*", [...all, now]);
  const id = "voice-" + crypto.randomBytes(12).toString("hex");
  const src = path4.join(MEDIA_DIR, id + ".src"), mp3 = path4.join(MEDIA_DIR, id + ".mp3");
  try {
    fs6.writeFileSync(src, Buffer.from(m[2], "base64"));
    await exec(FFMPEG, ["-y", "-hide_banner", "-loglevel", "error", "-i", src, "-t", "30", "-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k", mp3], 6e4);
    const r = await submit2("fal-ai/wizper", { audio_url: ref(`/media/${id}.mp3`), task: "transcribe", language: null });
    if (!r.ok) throw new Error(r.error.admin);
    for (let i = 0; i < 40; i++) {
      await new Promise((ok) => setTimeout(ok, 800));
      const c = await check2(r.job);
      if (c.state === "failed") throw new Error(c.error);
      if (c.state === "done") {
        const text = String(c.data?.text || "").trim();
        // на тишине распознавалка «слышит» короткие английские фразы — это не пожелание
        return { text: /^(you|thank you|thanks for watching|bye)?[.!\s]*$/i.test(text) ? "" : text.slice(0, 200) };
      }
    }
    throw new Error("timeout");
  } catch (e) {
    console.error("voice:", e.message);
    throw new UserError2("Voice recognition is unavailable right now. Type your wish instead.", 503);
  } finally {
    for (const f of [src, mp3]) fs2.rmSync(f, { force: true });
  }
}
var reportIp = (req) => crypto.createHash("sha256").update("sd-report|" + (String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "")).digest("hex").slice(0, 20);
function addReport(req, b) {
  const link = String(b.link || "").trim().slice(0, 500), email = String(b.email || "").trim().slice(0, 120);
  if (link.length < 3 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new UserError2("Проверьте ссылку и e-mail.");
  const ip = reportIp(req), day = Date.now() - 864e5;
  if (db.reports.filter((r) => r.ip === ip && r.created > day).length >= 5) throw new UserError2("Слишком много жалоб с одного адреса. Напишите нам на почту.", 429);
  // пытаемся сразу найти видео по ссылке вида /media/sd-<id>.mp4 или по id
  const m = link.match(/sd-([a-f0-9]{16})/) || link.match(/\b([a-f0-9]{16})\b/);
  const job = m && db.jobs.find((j) => j.id === m[1]);
  const r = { id: newId(), created: Date.now(), link, email, reason: ["consent", "minor", "sexual", "other"].includes(b.reason) ? b.reason : "other", details: String(b.details || "").trim().slice(0, 1500), lang: HOME_LANGS.includes(b.lang) ? b.lang : "es", status: "new", ip, job: job?.id || "" };
  db.reports.unshift(r);
  if (db.reports.length > 2000) db.reports.length = 2000;
  save();
  return r;
}
// удалить видео по жалобе: файлы готового ролика, превью, и пример/рекламу, если их делали из него
function takedownJob(id) {
  const j = db.jobs.find((x) => x.id === id);
  if (!j) throw new UserError2("Видео не найдено.", 404);
  removeMedia(`sd-${j.id}`);
  for (const p of [j.result, j.poster]) if (p) fs6.rmSync(fileOf(p), { force: true });
  j.status = "removed";
  j.result = "";
  j.poster = "";
  j.removed = Date.now();
  save();
}

var PAGES = { "/admin": "admin.html" };
function serveStatic(req, res, pathname) {
  const page = PAGES[pathname];
  const file = page && path6.join(PUBLIC, page);
  if (file && fs6.existsSync(file)) {
    const h = { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-content-type-options": "nosniff" };
    if (pathname === "/admin") h["x-robots-tag"] = "noindex, nofollow";
    res.writeHead(200, h);
    return fs6.createReadStream(file).pipe(res);
  }
  // главная на трёх языках; старые адреса ?lang=… ведут на новые
  const q = new URL(req.url, "http://x").searchParams, ql = q.get("lang");
  if (pathname === "/" && HOME_LANGS.includes(ql)) {
    q.delete("lang");
    res.writeHead(301, { location: HOME_PATH[ql] + (q.toString() ? "?" + q : "") });
    return res.end();
  }
  if (pathname === "/es") { res.writeHead(301, { location: "/" }); return res.end(); }
  // первый заход на /: сразу открываем версию на языке телефона или ранее выбранную
  if (pathname === "/" && !ql) {
    const to = autoLangRedirect(req, new URL(req.url, "http://x"), HOME_PATH);
    if (to) { res.writeHead(302, { location: to, vary: "Accept-Language, Cookie", "cache-control": "no-store" }); return res.end(); }
  }
  if (pathname === "/" || /^\/(en|ru|fr|de|sv)$/.test(pathname)) return sendHtml(req, res, 200, renderHome(req, pathname === "/" ? "es" : pathname.slice(1)));
  const rm = pathname.match(/^(?:\/(en|ru))?\/report$/);
  if (rm) return sendHtml(req, res, 200, reportPage(req, rm[1] || "es"));
  const lm = pathname.match(/^(?:\/(en|ru))?\/(privacy|terms)$/);
  if (lm) return sendHtml(req, res, 200, legalPage(req, lm[1] || "es", lm[2]));
  if (pathname === "/sitemap.xml") { res.writeHead(200, { "content-type": "application/xml; charset=utf-8" }); return res.end(sitemapXml(req)); }
  if (pathname === "/robots.txt") { res.writeHead(200, { "content-type": "text/plain; charset=utf-8" }); return res.end(robotsTxt(req)); }
  // файлы подтверждения сайта для TikTok Developers (URL prefix): /tiktok<код>.txt
  // ещё коды можно добавить в Railway → Variables: TIKTOK_SITE_VERIFY=код1,код2
  const tv = pathname.match(/^\/tiktok([A-Za-z0-9]+)\.txt$/);
  if (tv && ["iA3rGYz68zwelZH3aSm6c9gDIxWCYcwN", ...String(process.env.TIKTOK_SITE_VERIFY || "").split(",").map((s) => s.trim())].includes(tv[1])) {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    return res.end("tiktok-developers-site-verification=" + tv[1]);
  }
  if (pathname === "/app") return sendHtml(req, res, 200, appPage(req));
  // IndexNow: ключ подтверждает, что адреса в Bing и других поисковиках подаёт владелец сайта
  if (pathname === "/5f432489f203488986804482b64c4554.txt") { res.writeHead(200, { "content-type": "text/plain; charset=utf-8" }); return res.end("5f432489f203488986804482b64c4554"); }
  if (pathname === "/google1fb72916db470e8e.html") { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); return res.end("google-site-verification: google1fb72916db470e8e.html"); }
  if (pathname === "/llms.txt") { res.writeHead(200, { "content-type": "text/markdown; charset=utf-8" }); return res.end(llmsText(req)); }
  res.writeHead(302, { location: "/" });
  res.end();
}
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const handler = routes[`${req.method} ${url.pathname}`];
  try {
    if (handler) return await handler(req, res, url);
    if (url.pathname.startsWith("/api/")) return json(res, { error: tr("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E", langOf(req)) }, 404);
    if (url.pathname.startsWith("/media/") && (req.method === "GET" || req.method === "HEAD")) {
      if (serveMedia(req, res, url.pathname.slice(7))) return;
      res.writeHead(404);
      return res.end();
    }
    serveStatic(req, res, url.pathname);
  } catch (e) {
    if (!(e instanceof UserError2)) console.error(e);
    if (!res.headersSent) json(res, { error: tr(e instanceof UserError2 ? e.message : "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.", url.pathname.startsWith("/api/admin") ? "ru" : langOf(req)) }, e.status || 500);
  }
}).listen(PORT, () => console.log(`${BRAND}: \u0441\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043D\u0430 \u043F\u043E\u0440\u0442\u0443 ${PORT}. \u0414\u0430\u043D\u043D\u044B\u0435: ${DATA_DIR}${PERSISTENT ? "" : " (Volume \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D!)"}`));
setInterval(() => {
  if (busy()) poll().catch(() => {
  });
}, 4e3);
setInterval(() => cleanup(), 3600 * 1e3);
setTimeout(() => cleanup(), 60e3);

