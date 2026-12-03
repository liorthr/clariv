// =====================================================================
// API de Clariv — Cloudflare Pages Functions + base de données D1 (SQLite)
// Toutes les routes /api/* passent par ce fichier.
//
// Configuration (tableau de bord Cloudflare > Pages > clariv > Settings) :
//   - Binding D1 nommé « DB »  (obligatoire)
//   - Variable « ADMIN_EMAIL » = votre email (ce compte devient administrateur)
//   - Secret « STRIPE_SECRET_KEY » = clé secrète (ou restreinte) Stripe pour le paiement
// Les tables sont créées automatiquement au premier appel.
import { getFullLesson } from "../../src/content/full.js";

// Prix Stripe (identifiants publics) : 39,99 €/mois après 28 jours d'essai à 24,36 €
const DEFAULT_PRICE_MONTHLY = "price_1UibiWRPoHBbnJzZS993wk9I";
const DEFAULT_PRICE_TRIAL = "price_1UibidRPoHBbnJzZQDkarGBs";
const TRIAL_DAYS = 28;
const ACCESS_STATUSES = ["trialing", "active", "past_due", "manual"]; // manual : accès offert par l'admin // past_due : délai de grâce pendant que Stripe relance le paiement
const SUBSCRIPTION_RECHECK_HOURS = 6;
// =====================================================================

const SESSION_DAYS = 30;
const PBKDF2_ITERATIONS = 20000; // limité par le temps CPU de l'offre gratuite ; stocké avec chaque mot de passe pour pouvoir l'augmenter plus tard
const MAX_FAILED_LOGINS = 8;
const LOCK_MINUTES = 15;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    answers TEXT NOT NULL DEFAULT '{}',
    interests TEXT NOT NULL DEFAULT '[]',
    plan TEXT NOT NULL DEFAULT 'free',
    is_admin INTEGER NOT NULL DEFAULT 0,
    failed_logins INTEGER NOT NULL DEFAULT 0,
    locked_until TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions(user_id)`,
  `CREATE TABLE IF NOT EXISTS lesson_progress (
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    track_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'in_progress',
    quiz_score INTEGER,
    notes TEXT,
    completed_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (user_id, track_id, lesson_id)
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    first_name TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    answers TEXT NOT NULL DEFAULT '{}',
    source TEXT NOT NULL DEFAULT 'form'
  )`,
  `CREATE INDEX IF NOT EXISTS leads_created_idx ON leads(created_at)`,
  `CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    user_id TEXT,
    email TEXT,
    name TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'nouveau'
  )`,
];

// Colonnes ajoutées après la première version (ignorées si elles existent déjà)
const MIGRATIONS = [
  "ALTER TABLE users ADD COLUMN stripe_customer_id TEXT",
  "ALTER TABLE users ADD COLUMN stripe_subscription_id TEXT",
  "ALTER TABLE users ADD COLUMN subscription_status TEXT",
  "ALTER TABLE users ADD COLUMN current_period_end TEXT",
  "ALTER TABLE users ADD COLUMN plan_checked_at TEXT",
];

let schemaReady = null;
function ensureSchema(db) {
  if (!schemaReady) {
    schemaReady = (async () => {
      await db.batch(SCHEMA.map((s) => db.prepare(s)));
      for (const m of MIGRATIONS) {
        try {
          await db.prepare(m).run();
        } catch {
          /* colonne déjà présente */
        }
      }
    })().catch((e) => {
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}

// ---------- utilitaires ----------
const now = () => new Date().toISOString();
const uuid = () => crypto.randomUUID();
const enc = new TextEncoder();
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex) => new Uint8Array(hex.match(/.{2}/g).map((h) => parseInt(h, 16)));

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

async function body(request) {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "Requête invalide.");
  }
}

const str = (v, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;
const safeJson = (v, fallback) => {
  try {
    const s = JSON.stringify(v ?? fallback);
    return s.length > 5000 ? JSON.stringify(fallback) : s;
  } catch {
    return JSON.stringify(fallback);
  }
};

// ---------- mots de passe (PBKDF2-SHA256 + sel aléatoire) ----------
async function pbkdf2(password, salt, iterations) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${toHex(hash)}`;
}

async function verifyPassword(password, stored) {
  const [algo, iter, saltHex, hashHex] = String(stored).split("$");
  if (algo !== "pbkdf2") return false;
  const hash = toHex(await pbkdf2(password, fromHex(saltHex), Number(iter)));
  // comparaison à temps constant
  if (hash.length !== hashHex.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) diff |= hash.charCodeAt(i) ^ hashHex.charCodeAt(i);
  return diff === 0;
}

const sha256 = async (s) => toHex(await crypto.subtle.digest("SHA-256", enc.encode(s)));

// ---------- sessions (cookie HttpOnly) ----------
function cookieHeader(request, token, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `clariv_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function readCookie(request) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)clariv_session=([a-f0-9]{64})/);
  return m ? m[1] : null;
}

async function createSession(db, request, userId) {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
  await db
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)")
    .bind(await sha256(token), userId, expires, now())
    .run();
  return cookieHeader(request, token, SESSION_DAYS * 86400);
}

async function currentUser(db, request) {
  const token = readCookie(request);
  if (!token) return null;
  const row = await db
    .prepare("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?")
    .bind(await sha256(token), now())
    .first();
  return row || null;
}

function hasAccess(u, env) {
  return isAdmin(u, env) || ACCESS_STATUSES.includes(u.subscription_status);
}

function publicProfile(u, env) {
  return {
    has_access: hasAccess(u, env),
    subscription_status: u.subscription_status || null,
    current_period_end: u.current_period_end || null,
    id: u.id,
    email: u.email,
    full_name: u.full_name,
    phone: u.phone,
    answers: JSON.parse(u.answers || "{}"),
    interests: JSON.parse(u.interests || "[]"),
    plan: u.plan,
    is_admin: isAdmin(u, env),
    created_at: u.created_at,
  };
}

function isAdmin(u, env) {
  const admins = String(env.ADMIN_EMAIL || "")
    .toLowerCase()
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return Boolean(u.is_admin) || admins.includes(u.email);
}

async function requireUser(db, request) {
  const u = await currentUser(db, request);
  if (!u) throw new HttpError(401, "Non connecté");
  return u;
}

async function requireAccess(db, request, env) {
  const u = await requireUser(db, request);
  if (!hasAccess(u, env)) throw new HttpError(402, "Abonnement requis pour accéder à ce contenu.");
  return u;
}

// ---------- Stripe (API REST, sans dépendance) ----------
function formEncode(obj, prefix = "", out = []) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") formEncode(v, key, out);
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
  }
  return out.join("&");
}

async function stripe(env, method, path, params) {
  if (!env.STRIPE_SECRET_KEY) throw new HttpError(503, "Le paiement n'est pas encore configuré. Réessayez plus tard.");
  const url = `https://api.stripe.com/v1/${path}`;
  const res = await fetch(method === "GET" && params ? `${url}?${formEncode(params)}` : url, {
    method,
    headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
    body: method === "GET" ? undefined : formEncode(params || {}),
  });
  const data = await res.json();
  if (!res.ok) {
    console.error("Stripe", path, data?.error?.message);
    throw new HttpError(502, "Le service de paiement a renvoyé une erreur. Réessayez dans un instant.");
  }
  return data;
}

const toIso = (sec) => (sec ? new Date(sec * 1000).toISOString() : null);

async function saveSubscription(db, userId, sub, customerId) {
  const periodEnd = sub.items?.data?.[0]?.current_period_end ?? sub.current_period_end ?? sub.trial_end;
  await db
    .prepare("UPDATE users SET stripe_customer_id = COALESCE(?, stripe_customer_id), stripe_subscription_id = ?, subscription_status = ?, current_period_end = ?, plan_checked_at = ?, plan = ? WHERE id = ?")
    .bind(customerId || null, sub.id, sub.status, toIso(periodEnd), now(), ACCESS_STATUSES.includes(sub.status) ? "premium" : "free", userId)
    .run();
}

// Revérifie l'abonnement auprès de Stripe de temps en temps (résiliation, impayé…)
async function refreshSubscription(db, env, u) {
  if (!u.stripe_subscription_id || !env.STRIPE_SECRET_KEY) return u;
  const last = u.plan_checked_at ? Date.parse(u.plan_checked_at) : 0;
  if (Date.now() - last < SUBSCRIPTION_RECHECK_HOURS * 3600e3) return u;
  try {
    const sub = await stripe(env, "GET", `subscriptions/${u.stripe_subscription_id}`);
    await saveSubscription(db, u.id, sub);
    return await db.prepare("SELECT * FROM users WHERE id = ?").bind(u.id).first();
  } catch (e) {
    console.error("Vérification abonnement impossible", e.message);
    return u;
  }
}

async function requireAdmin(db, request, env) {
  const u = await requireUser(db, request);
  if (!isAdmin(u, env)) throw new HttpError(403, "Accès réservé à l'administrateur");
  return u;
}

// ---------- routes ----------
async function route(method, path, request, env) {
  const db = env.DB;

  if (path === "health") {
    if (!db) return json({ ok: true, db: false });
    await ensureSchema(db);
    return json({ ok: true, db: true });
  }
  if (!db) throw new HttpError(503, "Base de données non configurée (binding D1 « DB » manquant).");
  await ensureSchema(db);

  // ----- authentification -----
  if (path === "auth/session" && method === "GET") {
    let u = await currentUser(db, request);
    if (u) u = await refreshSubscription(db, env, u);
    return json({ user: u ? { id: u.id, email: u.email } : null, profile: u ? publicProfile(u, env) : null });
  }

  if (path === "auth/signup" && method === "POST") {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase();
    const password = typeof b.password === "string" ? b.password : "";
    if (!isEmail(email)) throw new HttpError(400, "Email invalide.");
    if (password.length < 8 || password.length > 200) throw new HttpError(400, "Le mot de passe doit contenir au moins 8 caractères.");
    const exists = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (exists) throw new HttpError(409, "Un compte existe déjà avec cet email. Connectez-vous.");
    const id = uuid();
    const interests = Array.isArray(b.interests) ? b.interests.filter((x) => typeof x === "string").slice(0, 10) : [];
    await db
      .prepare("INSERT INTO users (id, email, password_hash, full_name, phone, answers, interests, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, email, await hashPassword(password), str(b.fullName, 120), str(b.phone, 30), safeJson(b.answers, {}), JSON.stringify(interests), now())
      .run();
    return json({ ok: true }, 201, { "set-cookie": await createSession(db, request, id) });
  }

  if (path === "auth/login" && method === "POST") {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase();
    const u = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
    const generic = new HttpError(401, "Email ou mot de passe incorrect.");
    if (!u) {
      await hashPassword("x"); // temps de réponse similaire, que le compte existe ou non
      throw generic;
    }
    if (u.locked_until && u.locked_until > now()) throw new HttpError(429, `Trop de tentatives. Réessayez dans ${LOCK_MINUTES} minutes.`);
    if (!(await verifyPassword(String(b.password || ""), u.password_hash))) {
      const fails = u.failed_logins + 1;
      const lock = fails >= MAX_FAILED_LOGINS ? new Date(Date.now() + LOCK_MINUTES * 60e3).toISOString() : null;
      await db.prepare("UPDATE users SET failed_logins = ?, locked_until = ? WHERE id = ?").bind(lock ? 0 : fails, lock, u.id).run();
      throw generic;
    }
    await db.batch([
      db.prepare("UPDATE users SET failed_logins = 0, locked_until = NULL WHERE id = ?").bind(u.id),
      db.prepare("DELETE FROM sessions WHERE user_id = ? AND expires_at < ?").bind(u.id, now()),
    ]);
    return json({ ok: true }, 200, { "set-cookie": await createSession(db, request, u.id) });
  }

  if (path === "auth/logout" && method === "POST") {
    const token = readCookie(request);
    if (token) await db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
    return json({ ok: true }, 200, { "set-cookie": cookieHeader(request, "", 0) });
  }

  // Mot de passe oublié : crée une demande visible dans l'espace admin (pas d'envoi d'email)
  if (path === "auth/reset-request" && method === "POST") {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase();
    if (!isEmail(email)) throw new HttpError(400, "Email invalide.");
    const u = await db.prepare("SELECT id, full_name FROM users WHERE email = ?").bind(email).first();
    if (u) {
      const recent = await db
        .prepare("SELECT id FROM contact_messages WHERE email = ? AND subject = ? AND created_at > ?")
        .bind(email, "Mot de passe oublié", new Date(Date.now() - 3600e3).toISOString())
        .first();
      if (!recent)
        await db
          .prepare("INSERT INTO contact_messages (id, created_at, user_id, email, name, subject, message) VALUES (?, ?, ?, ?, ?, ?, ?)")
          .bind(uuid(), now(), u.id, email, u.full_name, "Mot de passe oublié", "Demande de réinitialisation du mot de passe. Utilisez « Membres » > « Réinitialiser » dans l'espace admin, puis envoyez le mot de passe provisoire à ce membre.")
          .run();
    }
    return json({ ok: true });
  }

  // ----- profil -----
  if (path === "profile" && method === "PATCH") {
    const u = await requireUser(db, request);
    const b = await body(request);
    const next = {
      full_name: b.full_name !== undefined ? str(b.full_name, 120) : u.full_name,
      phone: b.phone !== undefined ? str(b.phone, 30) : u.phone,
      answers: b.answers !== undefined ? safeJson(b.answers, {}) : u.answers,
      interests: Array.isArray(b.interests) ? JSON.stringify(b.interests.filter((x) => typeof x === "string").slice(0, 10)) : u.interests,
    };
    await db
      .prepare("UPDATE users SET full_name = ?, phone = ?, answers = ?, interests = ? WHERE id = ?")
      .bind(next.full_name, next.phone, next.answers, next.interests, u.id)
      .run();
    return json(publicProfile({ ...u, ...next }, env));
  }

  if (path === "profile/password" && method === "POST") {
    const u = await requireUser(db, request);
    const b = await body(request);
    if (!(await verifyPassword(String(b.current || ""), u.password_hash))) throw new HttpError(400, "Mot de passe actuel incorrect.");
    if (typeof b.password !== "string" || b.password.length < 8) throw new HttpError(400, "Le nouveau mot de passe doit contenir au moins 8 caractères.");
    await db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").bind(await hashPassword(b.password), u.id).run();
    return json({ ok: true });
  }

  // ----- progression -----
  if (path === "progress" && method === "GET") {
    const u = await requireAccess(db, request, env);
    const { results } = await db.prepare("SELECT * FROM lesson_progress WHERE user_id = ?").bind(u.id).all();
    return json(results);
  }

  if (path === "progress" && method === "PUT") {
    const u = await requireAccess(db, request, env);
    const b = await body(request);
    const track = str(b.track_id, 60);
    const lesson = str(b.lesson_id, 80);
    if (!track || !lesson) throw new HttpError(400, "Leçon invalide.");
    const status = b.status === "completed" ? "completed" : "in_progress";
    const score = Number.isFinite(b.quiz_score) ? Math.max(0, Math.min(100, Math.round(b.quiz_score))) : null;
    const t = now();
    await db
      .prepare(
        `INSERT INTO lesson_progress (user_id, track_id, lesson_id, status, quiz_score, notes, completed_at, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?8)
         ON CONFLICT (user_id, track_id, lesson_id) DO UPDATE SET
           status = CASE WHEN lesson_progress.status = 'completed' THEN 'completed' ELSE excluded.status END,
           quiz_score = CASE WHEN excluded.quiz_score IS NULL THEN lesson_progress.quiz_score ELSE MAX(COALESCE(lesson_progress.quiz_score, 0), excluded.quiz_score) END,
           notes = COALESCE(excluded.notes, lesson_progress.notes),
           completed_at = COALESCE(lesson_progress.completed_at, excluded.completed_at),
           updated_at = excluded.updated_at`
      )
      .bind(u.id, track, lesson, status, score, b.notes !== undefined ? str(b.notes, 20000) : null, status === "completed" ? t : null, t)
      .run();
    const row = await db.prepare("SELECT * FROM lesson_progress WHERE user_id = ? AND track_id = ? AND lesson_id = ?").bind(u.id, track, lesson).first();
    return json(row);
  }

  // ----- prospects (public) -----
  if (path === "leads" && method === "POST") {
    const b = await body(request);
    const email = str(b.email, 254).toLowerCase();
    if (!isEmail(email)) throw new HttpError(400, "Email invalide.");
    await db
      .prepare("INSERT INTO leads (id, created_at, first_name, email, phone, answers) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(uuid(), now(), str(b.first_name, 80), email, str(b.phone, 30) || null, safeJson(b.answers, {}))
      .run();
    return json({ ok: true }, 201);
  }

  // ----- messages -----
  if (path === "messages" && method === "POST") {
    const u = await requireAccess(db, request, env);
    const b = await body(request);
    const subject = str(b.subject, 150);
    const message = str(b.message, 5000);
    if (!subject || !message) throw new HttpError(400, "Sujet et message obligatoires.");
    await db
      .prepare("INSERT INTO contact_messages (id, created_at, user_id, email, name, subject, message) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(uuid(), now(), u.id, u.email, u.full_name, subject, message)
      .run();
    return json({ ok: true }, 201);
  }

  // ----- contenu d'une leçon (abonnés uniquement) -----
  if (path === "content/lesson" && method === "GET") {
    const u = await requireAccess(db, request, env);
    const q = new URL(request.url).searchParams;
    const found = getFullLesson(q.get("track") || "", q.get("lesson") || "");
    if (!found) throw new HttpError(404, "Leçon introuvable.");
    if (found.index > 0) {
      const prev = found.track.lessons[found.index - 1];
      const done = await db
        .prepare("SELECT 1 FROM lesson_progress WHERE user_id = ? AND track_id = ? AND lesson_id = ? AND status = 'completed'")
        .bind(u.id, found.track.id, prev.id)
        .first();
      if (!done && !isAdmin(u, env)) throw new HttpError(403, "Réussissez le quiz de la leçon précédente pour ouvrir celle-ci.");
    }
    return json(found.lesson);
  }

  // ----- abonnement Stripe -----
  if (path === "billing/checkout" && method === "POST") {
    const u = await requireUser(db, request);
    if (hasAccess(u, env)) return json({ url: "/" });
    const origin = new URL(request.url).origin;
    const session = await stripe(env, "POST", "checkout/sessions", {
      mode: "subscription",
      line_items: {
        0: { price: env.STRIPE_PRICE_MONTHLY || DEFAULT_PRICE_MONTHLY, quantity: 1 },
        1: { price: env.STRIPE_PRICE_TRIAL || DEFAULT_PRICE_TRIAL, quantity: 1 },
      },
      subscription_data: { trial_period_days: TRIAL_DAYS, metadata: { user_id: u.id } },
      client_reference_id: u.id,
      ...(u.stripe_customer_id ? { customer: u.stripe_customer_id } : { customer_email: u.email }),
      metadata: { user_id: u.id },
      locale: "fr",
      allow_promotion_codes: "true",
      success_url: `${origin}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/abonnement?annule=1`,
    });
    return json({ url: session.url });
  }

  if (path === "billing/confirm" && method === "POST") {
    const u = await requireUser(db, request);
    const b = await body(request);
    const id = str(b.session_id, 200);
    if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) throw new HttpError(400, "Session de paiement invalide.");
    const session = await stripe(env, "GET", `checkout/sessions/${id}`, { expand: { 0: "subscription" } });
    if (session.client_reference_id !== u.id) throw new HttpError(403, "Ce paiement ne correspond pas à votre compte.");
    if (session.status !== "complete" || !session.subscription) throw new HttpError(402, "Le paiement n'est pas encore confirmé.");
    await saveSubscription(db, u.id, session.subscription, session.customer);
    const fresh = await db.prepare("SELECT * FROM users WHERE id = ?").bind(u.id).first();
    return json(publicProfile(fresh, env));
  }

  if (path === "billing/portal" && method === "POST") {
    const u = await requireUser(db, request);
    if (!u.stripe_customer_id) throw new HttpError(400, "Aucun abonnement associé à ce compte.");
    const portal = await stripe(env, "POST", "billing_portal/sessions", {
      customer: u.stripe_customer_id,
      return_url: `${new URL(request.url).origin}/profil`,
      locale: "fr",
    });
    return json({ url: portal.url });
  }

  // ----- administration -----
  if (path.startsWith("admin/")) {
    await requireAdmin(db, request, env);
    if (path === "admin/profiles" && method === "GET") {
      const { results } = await db.prepare("SELECT * FROM users ORDER BY created_at DESC").all();
      return json(results.map((u) => publicProfile(u, env)));
    }
    if (path === "admin/progress" && method === "GET") {
      const { results } = await db.prepare("SELECT user_id, track_id, lesson_id, status, quiz_score, completed_at, updated_at FROM lesson_progress").all();
      return json(results);
    }
    if (path === "admin/leads" && method === "GET") {
      const { results } = await db.prepare("SELECT * FROM leads ORDER BY created_at DESC").all();
      return json(results.map((l) => ({ ...l, answers: JSON.parse(l.answers || "{}") })));
    }
    if (path === "admin/messages" && method === "GET") {
      const { results } = await db.prepare("SELECT * FROM contact_messages ORDER BY created_at DESC").all();
      return json(results);
    }
    let m = path.match(/^admin\/messages\/([\w-]+)$/);
    if (m && method === "PATCH") {
      const b = await body(request);
      if (!["nouveau", "lu", "traité"].includes(b.status)) throw new HttpError(400, "Statut invalide.");
      await db.prepare("UPDATE contact_messages SET status = ? WHERE id = ?").bind(b.status, m[1]).run();
      return json({ ok: true });
    }
    m = path.match(/^admin\/users\/([\w-]+)\/access$/);
    if (m && method === "POST") {
      const b = await body(request);
      const u = await db.prepare("SELECT * FROM users WHERE id = ?").bind(m[1]).first();
      if (!u) throw new HttpError(404, "Membre introuvable.");
      if (b.grant) {
        await db.prepare("UPDATE users SET subscription_status = 'manual', plan = 'premium' WHERE id = ?").bind(u.id).run();
      } else if (u.subscription_status === "manual") {
        await db.prepare("UPDATE users SET subscription_status = NULL, plan = 'free' WHERE id = ?").bind(u.id).run();
      } else if (u.stripe_subscription_id) {
        throw new HttpError(400, "Ce membre a un abonnement Stripe : annulez-le depuis Stripe.");
      }
      const fresh = await db.prepare("SELECT * FROM users WHERE id = ?").bind(u.id).first();
      return json(publicProfile(fresh, env));
    }
    m = path.match(/^admin\/users\/([\w-]+)\/reset-password$/);
    if (m && method === "POST") {
      const alphabet = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      const bytes = crypto.getRandomValues(new Uint8Array(12));
      const temp = [...bytes].map((x) => alphabet[x % alphabet.length]).join("");
      const r = await db.prepare("UPDATE users SET password_hash = ?, failed_logins = 0, locked_until = NULL WHERE id = ?").bind(await hashPassword(temp), m[1]).run();
      if (!r.meta.changes) throw new HttpError(404, "Membre introuvable.");
      await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(m[1]).run();
      return json({ password: temp });
    }
  }

  throw new HttpError(404, "Route inconnue.");
}

export async function onRequest({ request, env, params }) {
  const path = (params.path || []).join("/");
  const method = request.method;

  // Protection CSRF : les requêtes qui modifient des données doivent venir du site lui-même
  if (method !== "GET" && method !== "HEAD") {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return json({ error: "Origine refusée." }, 403);
  }

  try {
    return await route(method, path, request, env);
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status);
    console.error(e);
    return json({ error: "Erreur serveur. Réessayez dans un instant." }, 500);
  }
}
