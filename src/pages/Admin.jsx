import { useEffect, useMemo, useState } from "react";
import { Users, UserPlus, Mail, CheckCircle2, Download } from "lucide-react";
import { api } from "../lib/backend.js";
import { TRACKS, getTrack } from "../content/index.js";
import Spinner from "../components/Spinner.jsx";

const TABS = [
  { id: "overview", label: "Vue d'ensemble" },
  { id: "members", label: "Membres" },
  { id: "leads", label: "Prospects" },
  { id: "messages", label: "Messages" },
];

const fmt = (d) => (d ? new Date(d).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }) : "—");

const ANSWER_LABELS = {
  used_ai: "A déjà utilisé l'IA",
  age_range: "Âge",
  used_chatgpt: "ChatGPT",
  interests: "Sujets",
  income_goal: "Objectif de revenus (1 an)",
  time: "Temps / semaine",
  ai_level: "Niveau IA",
};

function toCSV(rows) {
  const keys = ["created_at", "first_name", "email", "phone", ...Object.keys(ANSWER_LABELS)];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    keys
      .map((k) => {
        const v = k in ANSWER_LABELS ? r.answers?.[k] : r[k];
        return esc(Array.isArray(v) ? v.join(" | ") : v);
      })
      .join(";")
  );
  return "﻿" + [keys.map(esc).join(";"), ...lines].join("\n");
}

export default function Admin() {
  const [tab, setTab] = useState("overview");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [resetFor, setResetFor] = useState(null);

  const load = async () => {
    try {
      const [profiles, progress, leads, messages] = await Promise.all([
        api.admin.listProfiles(),
        api.admin.listAllProgress(),
        api.admin.listLeads(),
        api.admin.listMessages(),
      ]);
      setData({ profiles, progress, leads, messages });
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const totalLessons = TRACKS.reduce((n, t) => n + t.lessons.length, 0);

  const perUser = useMemo(() => {
    const m = new Map();
    (data?.progress || []).forEach((r) => {
      if (r.status !== "completed") return;
      const u = m.get(r.user_id) || { done: 0, last: null };
      u.done++;
      const d = r.completed_at || r.updated_at;
      if (!u.last || d > u.last) u.last = d;
      m.set(r.user_id, u);
    });
    return m;
  }, [data]);

  const perTrack = useMemo(
    () =>
      TRACKS.map((t) => ({
        track: t,
        completions: (data?.progress || []).filter((r) => r.track_id === t.id && r.status === "completed").length,
        learners: new Set((data?.progress || []).filter((r) => r.track_id === t.id).map((r) => r.user_id)).size,
      })),
    [data]
  );

  if (error) return <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>;
  if (!data) return <Spinner />;

  const newMessages = data.messages.filter((m) => m.status === "nouveau").length;

  const setStatus = async (id, status) => {
    await api.admin.setMessageStatus(id, status);
    setData((d) => ({ ...d, messages: d.messages.map((m) => (m.id === id ? { ...m, status } : m)) }));
  };

  const toggleAccess = async (p) => {
    const grant = p.subscription_status !== "manual";
    if (!window.confirm(grant ? `Donner l'accès complet à ${p.email} sans paiement ?` : `Retirer l'accès de ${p.email} ?`)) return;
    try {
      const updated = await api.admin.setAccess(p.id, grant);
      setData((d) => ({ ...d, profiles: d.profiles.map((x) => (x.id === p.id ? { ...x, ...updated } : x)) }));
    } catch (e) {
      alert(e.message);
    }
  };

  const resetPassword = async (p) => {
    if (!window.confirm(`Générer un nouveau mot de passe provisoire pour ${p.email} ? L'ancien ne fonctionnera plus.`)) return;
    try {
      const { password } = await api.admin.resetPassword(p.id);
      setResetFor({ id: p.id, password });
    } catch (e) {
      alert(e.message);
    }
  };

  const exportLeads = () => {
    const blob = new Blob([toCSV(data.leads)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `clariv-prospects-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="mx-auto max-w-page space-y-6 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Administration</h1>
        <p className="mt-1 text-ink-muted">Membres, prospects du questionnaire et messages.</p>
      </div>

      <div className="flex gap-1 overflow-x-auto rounded-xl bg-mist p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.id ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"
            }`}
          >
            {t.label}
            {t.id === "messages" && newMessages > 0 && <span className="ml-2 rounded-full bg-brand-700 px-1.5 text-xs text-white">{newMessages}</span>}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { icon: Users, label: "Membres", value: data.profiles.length },
              { icon: UserPlus, label: "Prospects", value: data.leads.length },
              { icon: CheckCircle2, label: "Leçons validées", value: data.progress.filter((r) => r.status === "completed").length },
              { icon: Mail, label: "Nouveaux messages", value: newMessages },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-5">
                <div className="flex items-center gap-2 text-ink-muted">
                  <Icon className="h-4 w-4" /> <span className="text-sm">{label}</span>
                </div>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-mist text-left text-ink-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Parcours</th>
                  <th className="px-5 py-3 font-medium">Apprenants</th>
                  <th className="px-5 py-3 font-medium">Leçons validées</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {perTrack.map(({ track, learners, completions }) => (
                  <tr key={track.id}>
                    <td className="px-5 py-3 font-medium">{track.title}</td>
                    <td className="px-5 py-3">{learners}</td>
                    <td className="px-5 py-3">{completions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "members" && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-mist text-left text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Membre</th>
                <th className="px-5 py-3 font-medium">Inscription</th>
                <th className="px-5 py-3 font-medium">Objectifs</th>
                <th className="px-5 py-3 font-medium">Progression</th>
                <th className="px-5 py-3 font-medium">Abonnement</th>
                <th className="px-5 py-3 font-medium">Dernière activité</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.profiles.map((p) => {
                const u = perUser.get(p.id) || { done: 0, last: null };
                return (
                  <tr key={p.id}>
                    <td className="px-5 py-3">
                      <p className="font-medium">{p.full_name || "—"} {p.is_admin && <span className="badge bg-brand-50 text-brand-700 ml-1">admin</span>}</p>
                      <p className="text-ink-muted">{p.email}</p>
                      {p.phone && <p className="text-ink-muted">{p.phone}</p>}
                    </td>
                    <td className="px-5 py-3 text-ink-muted">{fmt(p.created_at)}</td>
                    <td className="px-5 py-3 text-ink-muted">{(p.interests || []).map((i) => getTrack(i)?.title).filter(Boolean).join(", ") || "—"}</td>
                    <td className="px-5 py-3">
                      {u.done} / {totalLessons}
                    </td>
                    <td className="px-5 py-3">
                      {p.is_admin ? <span className="text-ink-muted">Admin</span> : p.subscription_status ? <span className={["trialing", "active"].includes(p.subscription_status) ? "font-bold text-success-700" : "font-bold text-gold-600"}>{{ trialing: "Essai", active: "Actif", past_due: "Impayé (relance)", canceled: "Résilié", unpaid: "Impayé", manual: "Accès offert" }[p.subscription_status] || p.subscription_status}</span> : <span className="text-ink-muted">Non payé</span>}
                      {!p.is_admin && !["trialing", "active", "past_due"].includes(p.subscription_status) && (
                        <button onClick={() => toggleAccess(p)} className="mt-1 block text-xs font-medium text-brand-700 hover:underline">
                          {p.subscription_status === "manual" ? "Retirer l'accès" : "Donner l'accès"}
                        </button>
                      )}
                    </td>
                    <td className="px-5 py-3 text-ink-muted">{fmt(u.last)}</td>
                    <td className="px-5 py-3 text-right">
                      {resetFor?.id === p.id ? (
                        <span className="text-xs">
                          Nouveau mot de passe : <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-sm text-ink">{resetFor.password}</code>
                        </span>
                      ) : (
                        <button onClick={() => resetPassword(p)} className="text-xs font-medium text-brand-700 hover:underline">
                          Réinitialiser le mot de passe
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {data.profiles.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-ink-muted">Aucun membre pour l'instant.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === "leads" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={exportLeads} className="btn-secondary" disabled={!data.leads.length}>
              <Download className="h-4 w-4" /> Exporter en CSV (Excel)
            </button>
          </div>
          <div className="space-y-3">
            {data.leads.map((l) => (
              <details key={l.id} className="card p-4 sm:p-5">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{l.first_name || "—"} · {l.email}</p>
                    <p className="text-sm text-ink-muted">{l.phone || "Pas de téléphone"}</p>
                  </div>
                  <span className="text-sm text-ink-muted">{fmt(l.created_at)}</span>
                </summary>
                <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-line pt-4 text-sm sm:grid-cols-2">
                  {Object.entries(ANSWER_LABELS).map(([k, label]) =>
                    l.answers?.[k] !== undefined ? (
                      <div key={k}>
                        <dt className="text-ink-muted">{label}</dt>
                        <dd className="font-medium">{Array.isArray(l.answers[k]) ? l.answers[k].map((x) => getTrack(x)?.title || x).join(", ") : l.answers[k]}</dd>
                      </div>
                    ) : null
                  )}
                </dl>
              </details>
            ))}
            {data.leads.length === 0 && <p className="card p-8 text-center text-ink-muted">Aucun prospect pour l'instant.</p>}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-3">
          {data.messages.map((m) => (
            <div key={m.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{m.subject}</p>
                  <p className="text-sm text-ink-muted">
                    {m.name || "—"} · <a className="text-brand-700 hover:underline" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`}>{m.email}</a> · {fmt(m.created_at)}
                  </p>
                </div>
                <select value={m.status} onChange={(e) => setStatus(m.id, e.target.value)} className="rounded-lg border border-line px-3 py-1.5 text-sm">
                  <option value="nouveau">Nouveau</option>
                  <option value="lu">Lu</option>
                  <option value="traité">Traité</option>
                </select>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm text-ink">{m.message}</p>
            </div>
          ))}
          {data.messages.length === 0 && <p className="card p-8 text-center text-ink-muted">Aucun message.</p>}
        </div>
      )}
    </div>
  );
}
