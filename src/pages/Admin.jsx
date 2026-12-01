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
  goal: "Objectif",
  age_range: "Âge",
  situation: "Situation",
  ai_level: "Niveau IA",
  interests: "Sujets",
  time: "Temps / semaine",
  income_goal: "Objectif de revenus",
  obstacle: "Frein principal",
  sold_online: "A déjà vendu en ligne",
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
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-ink-900 sm:text-5xl">Administration</h1>
        <p className="mt-1 text-text-muted">Membres, prospects du questionnaire et messages.</p>
      </div>

      <div className="flex gap-1 overflow-x-auto rounded-xl bg-paper-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.id ? "bg-white text-ink-900 shadow-sm" : "text-text-muted hover:text-ink-900"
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
                <div className="flex items-center gap-2 text-text-muted">
                  <Icon className="h-4 w-4" /> <span className="text-sm">{label}</span>
                </div>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-paper-100 text-left text-text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Parcours</th>
                  <th className="px-5 py-3 font-medium">Apprenants</th>
                  <th className="px-5 py-3 font-medium">Leçons validées</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-200">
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
            <thead className="bg-paper-100 text-left text-text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Membre</th>
                <th className="px-5 py-3 font-medium">Inscription</th>
                <th className="px-5 py-3 font-medium">Objectifs</th>
                <th className="px-5 py-3 font-medium">Progression</th>
                <th className="px-5 py-3 font-medium">Dernière activité</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper-200">
              {data.profiles.map((p) => {
                const u = perUser.get(p.id) || { done: 0, last: null };
                return (
                  <tr key={p.id}>
                    <td className="px-5 py-3">
                      <p className="font-medium">{p.full_name || "—"} {p.is_admin && <span className="badge bg-brand-50 text-brand-700 ml-1">admin</span>}</p>
                      <p className="text-text-muted">{p.email}</p>
                      {p.phone && <p className="text-text-faint">{p.phone}</p>}
                    </td>
                    <td className="px-5 py-3 text-text-muted">{fmt(p.created_at)}</td>
                    <td className="px-5 py-3 text-text-muted">{(p.interests || []).map((i) => getTrack(i)?.title).filter(Boolean).join(", ") || "—"}</td>
                    <td className="px-5 py-3">
                      {u.done} / {totalLessons}
                    </td>
                    <td className="px-5 py-3 text-text-muted">{fmt(u.last)}</td>
                    <td className="px-5 py-3 text-right">
                      {resetFor?.id === p.id ? (
                        <span className="text-xs">
                          Nouveau mot de passe : <code className="rounded bg-paper-100 px-1.5 py-0.5 font-mono text-sm text-ink-900">{resetFor.password}</code>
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
                  <td colSpan={6} className="px-5 py-8 text-center text-text-muted">Aucun membre pour l'instant.</td>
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
                    <p className="text-sm text-text-muted">{l.phone || "Pas de téléphone"}</p>
                  </div>
                  <span className="text-sm text-text-muted">{fmt(l.created_at)}</span>
                </summary>
                <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-paper-200 pt-4 text-sm sm:grid-cols-2">
                  {Object.entries(ANSWER_LABELS).map(([k, label]) =>
                    l.answers?.[k] !== undefined ? (
                      <div key={k}>
                        <dt className="text-text-muted">{label}</dt>
                        <dd className="font-medium">{Array.isArray(l.answers[k]) ? l.answers[k].map((x) => getTrack(x)?.title || x).join(", ") : l.answers[k]}</dd>
                      </div>
                    ) : null
                  )}
                </dl>
              </details>
            ))}
            {data.leads.length === 0 && <p className="card p-8 text-center text-text-muted">Aucun prospect pour l'instant.</p>}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-3">
          {data.messages.map((m) => (
            <div key={m.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{m.subject}</p>
                  <p className="text-sm text-text-muted">
                    {m.name || "—"} · <a className="text-brand-700 hover:underline" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`}>{m.email}</a> · {fmt(m.created_at)}
                  </p>
                </div>
                <select value={m.status} onChange={(e) => setStatus(m.id, e.target.value)} className="rounded-lg border border-paper-200 px-3 py-1.5 text-sm">
                  <option value="nouveau">Nouveau</option>
                  <option value="lu">Lu</option>
                  <option value="traité">Traité</option>
                </select>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm text-text">{m.message}</p>
            </div>
          ))}
          {data.messages.length === 0 && <p className="card p-8 text-center text-text-muted">Aucun message.</p>}
        </div>
      )}
    </div>
  );
}
