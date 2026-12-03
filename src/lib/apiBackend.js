// Client de l'API Clariv (Cloudflare Pages Functions, dossier /functions)
async function call(method, path, data) {
  const res = await fetch(`/api/${path}`, {
    method,
    credentials: "same-origin",
    headers: data ? { "content-type": "application/json" } : undefined,
    body: data ? JSON.stringify(data) : undefined,
  });
  let payload = null;
  try {
    payload = await res.json();
  } catch {
    /* réponse vide */
  }
  if (!res.ok) throw new Error(payload?.error || "Une erreur est survenue. Réessayez.");
  return payload;
}

export function createApiBackend() {
  const listeners = new Set();
  let cached = null; // { user, profile }

  const refresh = async () => {
    cached = await call("GET", "auth/session");
    return cached;
  };
  const emit = async () => {
    const s = await refresh();
    listeners.forEach((cb) => cb(s.user ? { user: s.user } : null));
  };

  return {
    mode: "cloudflare",
    auth: {
      async getSession() {
        const s = await refresh();
        return s.user ? { user: s.user } : null;
      },
      onChange(cb) {
        listeners.add(cb);
        return () => listeners.delete(cb);
      },
      async signUp(data) {
        await call("POST", "auth/signup", data);
        await emit();
        return { needsConfirmation: false };
      },
      async signIn(data) {
        await call("POST", "auth/login", data);
        await emit();
      },
      async signOut() {
        await call("POST", "auth/logout");
        await emit();
      },
      async resetPassword(email) {
        await call("POST", "auth/reset-request", { email });
      },
    },
    async getProfile() {
      const s = await refresh();
      return s.profile;
    },
    updateProfile: (patch) => call("PATCH", "profile", patch),
    updatePassword: (password, current) => call("POST", "profile/password", { password, current }),
    listProgress: () => call("GET", "progress"),
    saveProgress: (row) => call("PUT", "progress", row),
    createLead: (lead) => call("POST", "leads", lead),
    createMessage: (msg) => call("POST", "messages", msg),
    getLesson: (track, lesson) => call("GET", `content/lesson?track=${encodeURIComponent(track)}&lesson=${encodeURIComponent(lesson)}`),
    billing: {
      checkout: () => call("POST", "billing/checkout"),
      confirm: (sessionId) => call("POST", "billing/confirm", { session_id: sessionId }),
      portal: () => call("POST", "billing/portal"),
    },
    admin: {
      listProfiles: () => call("GET", "admin/profiles"),
      listAllProgress: () => call("GET", "admin/progress"),
      listLeads: () => call("GET", "admin/leads"),
      listMessages: () => call("GET", "admin/messages"),
      setMessageStatus: (id, status) => call("PATCH", `admin/messages/${id}`, { status }),
      resetPassword: (userId) => call("POST", `admin/users/${userId}/reset-password`),
      setAccess: (userId, grant) => call("POST", `admin/users/${userId}/access`, { grant }),
    },
  };
}
