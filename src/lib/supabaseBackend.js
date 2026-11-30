import { createClient } from "@supabase/supabase-js";

function check({ data, error }) {
  if (error) throw new Error(translate(error.message));
  return data;
}

function translate(msg = "") {
  if (/Invalid login credentials/i.test(msg)) return "Email ou mot de passe incorrect.";
  if (/already registered|already exists/i.test(msg)) return "Un compte existe déjà avec cet email. Connectez-vous.";
  if (/Email not confirmed/i.test(msg)) return "Veuillez confirmer votre email (vérifiez votre boîte de réception).";
  if (/Password should be at least/i.test(msg)) return "Le mot de passe doit contenir au moins 6 caractères.";
  if (/rate limit/i.test(msg)) return "Trop de tentatives. Réessayez dans quelques minutes.";
  return msg;
}

export function createSupabaseBackend(url, key) {
  const sb = createClient(url, key);
  const userId = async () => {
    const { data } = await sb.auth.getSession();
    if (!data.session) throw new Error("Non connecté");
    return data.session.user.id;
  };

  return {
    mode: "supabase",
    client: sb,
    auth: {
      async getSession() {
        const { data } = await sb.auth.getSession();
        return data.session;
      },
      onChange(cb) {
        const { data } = sb.auth.onAuthStateChange((_e, session) => cb(session));
        return () => data.subscription.unsubscribe();
      },
      async signUp({ email, password, fullName, phone, answers, interests }) {
        const data = check(
          await sb.auth.signUp({
            email: email.trim().toLowerCase(),
            password,
            options: {
              emailRedirectTo: window.location.origin + "/",
              data: { full_name: fullName || "", phone: phone || "", answers: answers || {}, interests: interests || [] },
            },
          })
        );
        return { needsConfirmation: !data.session };
      },
      async signIn({ email, password }) {
        check(await sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password }));
      },
      async signOut() {
        await sb.auth.signOut();
      },
      async resetPassword(email) {
        check(await sb.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: window.location.origin + "/profil" }));
      },
    },
    async getProfile() {
      const id = await userId();
      return check(await sb.from("profiles").select("*").eq("id", id).maybeSingle());
    },
    async updateProfile(patch) {
      const id = await userId();
      const { full_name, phone, interests, answers } = patch;
      const clean = Object.fromEntries(Object.entries({ full_name, phone, interests, answers }).filter(([, v]) => v !== undefined));
      return check(await sb.from("profiles").update(clean).eq("id", id).select().single());
    },
    async updatePassword(password) {
      check(await sb.auth.updateUser({ password }));
    },
    async listProgress() {
      const id = await userId();
      return check(await sb.from("lesson_progress").select("*").eq("user_id", id));
    },
    async saveProgress(row) {
      const user_id = await userId();
      return check(
        await sb
          .from("lesson_progress")
          .upsert({ ...row, user_id, updated_at: new Date().toISOString() }, { onConflict: "user_id,track_id,lesson_id" })
          .select()
          .single()
      );
    },
    async createLead(lead) {
      check(await sb.from("leads").insert(lead));
    },
    async createMessage({ subject, message }) {
      const id = await userId();
      const { data: p } = await sb.from("profiles").select("email, full_name").eq("id", id).single();
      check(await sb.from("contact_messages").insert({ user_id: id, email: p?.email, name: p?.full_name, subject, message }));
    },
    admin: {
      async listProfiles() {
        return check(await sb.from("profiles").select("*").order("created_at", { ascending: false }));
      },
      async listAllProgress() {
        return check(await sb.from("lesson_progress").select("*"));
      },
      async listLeads() {
        return check(await sb.from("leads").select("*").order("created_at", { ascending: false }));
      },
      async listMessages() {
        return check(await sb.from("contact_messages").select("*").order("created_at", { ascending: false }));
      },
      async setMessageStatus(id, status) {
        check(await sb.from("contact_messages").update({ status }).eq("id", id));
      },
    },
  };
}
