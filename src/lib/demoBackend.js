// Mode démo : toutes les données restent dans le navigateur (localStorage).
// Utile pour tester la plateforme sans base de données. NE PAS utiliser en production.
const DB_KEY = "clariv_demo_db_v1";
const SESSION_KEY = "clariv_demo_session_v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(DB_KEY)) || empty();
  } catch {
    return empty();
  }
}
function empty() {
  return { users: [], profiles: [], progress: [], leads: [], messages: [] };
}
function save(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const now = () => new Date().toISOString();

export function createDemoBackend() {
  const listeners = new Set();
  const currentUserId = () => localStorage.getItem(SESSION_KEY);
  const sessionFor = (db, id) => {
    const u = db.users.find((x) => x.id === id);
    return u ? { user: { id: u.id, email: u.email } } : null;
  };
  const emit = () => {
    const s = sessionFor(load(), currentUserId());
    listeners.forEach((cb) => cb(s));
  };
  const requireUser = () => {
    const id = currentUserId();
    if (!id) throw new Error("Non connecté");
    return id;
  };
  const requireAdmin = (db) => {
    const p = db.profiles.find((x) => x.id === currentUserId());
    if (!p?.is_admin) throw new Error("Accès réservé à l'administrateur");
  };

  return {
    mode: "demo",
    auth: {
      async getSession() {
        return sessionFor(load(), currentUserId());
      },
      onChange(cb) {
        listeners.add(cb);
        return () => listeners.delete(cb);
      },
      async signUp({ email, password, fullName, phone, answers, interests }) {
        const db = load();
        email = email.trim().toLowerCase();
        if (db.users.some((u) => u.email === email)) throw new Error("Un compte existe déjà avec cet email. Connectez-vous.");
        const id = uid();
        db.users.push({ id, email, password });
        db.profiles.push({
          id,
          email,
          full_name: fullName || "",
          phone: phone || "",
          answers: answers || {},
          interests: interests || [],
          is_admin: db.profiles.length === 0, // en démo, le premier compte créé est administrateur
          has_access: true, // en démo, pas de paiement
          plan: "free",
          created_at: now(),
        });
        save(db);
        localStorage.setItem(SESSION_KEY, id);
        emit();
        return { needsConfirmation: false };
      },
      async signIn({ email, password }) {
        const db = load();
        const u = db.users.find((x) => x.email === email.trim().toLowerCase());
        if (!u || u.password !== password) throw new Error("Email ou mot de passe incorrect.");
        localStorage.setItem(SESSION_KEY, u.id);
        emit();
      },
      async signOut() {
        localStorage.removeItem(SESSION_KEY);
        emit();
      },
      async resetPassword() {
        throw new Error("La réinitialisation du mot de passe n'est pas disponible en mode démo.");
      },
    },
    async getProfile() {
      const db = load();
      return db.profiles.find((p) => p.id === requireUser()) || null;
    },
    async updateProfile(patch) {
      const db = load();
      const p = db.profiles.find((x) => x.id === requireUser());
      const { is_admin, plan, id, email, ...safe } = patch;
      Object.assign(p, safe);
      save(db);
      return p;
    },
    async updatePassword() {
      throw new Error("Non disponible en mode démo.");
    },
    async listProgress() {
      const id = requireUser();
      return load().progress.filter((r) => r.user_id === id);
    },
    async saveProgress(row) {
      const db = load();
      const user_id = requireUser();
      const i = db.progress.findIndex((r) => r.user_id === user_id && r.track_id === row.track_id && r.lesson_id === row.lesson_id);
      const merged = { ...(i >= 0 ? db.progress[i] : { user_id, created_at: now() }), ...row, user_id, updated_at: now() };
      if (i >= 0) db.progress[i] = merged;
      else db.progress.push(merged);
      save(db);
      return merged;
    },
    // En démo (développement local uniquement), le contenu est lu directement dans les fichiers.
    // En production, ce code est retiré du site : le contenu ne passe que par l'API.
    async getLesson(trackId, lessonId) {
      if (import.meta.env.DEV) {
        const { getFullLesson } = await import("../content/full.js");
        const found = getFullLesson(trackId, lessonId);
        if (found) return found.lesson;
      }
      throw new Error("Contenu indisponible en mode démo.");
    },
    billing: {
      async checkout() {
        return { url: "/" };
      },
      async confirm() {
        return null;
      },
      async portal() {
        throw new Error("Non disponible en mode démo.");
      },
    },
    async createLead(lead) {
      const db = load();
      db.leads.push({ id: uid(), created_at: now(), ...lead });
      save(db);
    },
    async createMessage({ subject, message }) {
      const db = load();
      const p = db.profiles.find((x) => x.id === requireUser());
      db.messages.push({ id: uid(), created_at: now(), user_id: p.id, email: p.email, name: p.full_name, subject, message, status: "nouveau" });
      save(db);
    },
    admin: {
      async listProfiles() {
        const db = load();
        requireAdmin(db);
        return [...db.profiles].sort((a, b) => b.created_at.localeCompare(a.created_at));
      },
      async listAllProgress() {
        const db = load();
        requireAdmin(db);
        return db.progress;
      },
      async listLeads() {
        const db = load();
        requireAdmin(db);
        return [...db.leads].sort((a, b) => b.created_at.localeCompare(a.created_at));
      },
      async listMessages() {
        const db = load();
        requireAdmin(db);
        return [...db.messages].sort((a, b) => b.created_at.localeCompare(a.created_at));
      },
      async resetPassword(userId) {
        const db = load();
        requireAdmin(db);
        const u = db.users.find((x) => x.id === userId);
        if (!u) throw new Error("Membre introuvable.");
        u.password = Math.random().toString(36).slice(2, 12);
        save(db);
        return { password: u.password };
      },
      async setAccess(userId, grant) {
        const db = load();
        requireAdmin(db);
        const p = db.profiles.find((x) => x.id === userId);
        if (p) p.has_access = !!grant;
        save(db);
        return p;
      },
      async setMessageStatus(id, status) {
        const db = load();
        requireAdmin(db);
        const m = db.messages.find((x) => x.id === id);
        if (m) m.status = status;
        save(db);
      },
    },
  };
}
