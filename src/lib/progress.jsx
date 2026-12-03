import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "./backend.js";
import { useAuth } from "./auth.jsx";
import { TRACKS } from "../content/index.js";

export const PASS_RATIO = 0.6; // 60 % de bonnes réponses pour valider une leçon

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(async () => {
    if (!user) {
      setRows([]);
      setLoaded(false);
      return;
    }
    try {
      setRows(await api.listProgress());
    } catch {
      setRows([]); // pas encore abonné : pas de progression
    } finally {
      setLoaded(true);
    }
  }, [user]);

  useEffect(() => {
    reload();
  }, [reload]);

  const byKey = useMemo(() => {
    const m = new Map();
    rows.forEach((r) => m.set(`${r.track_id}/${r.lesson_id}`, r));
    return m;
  }, [rows]);

  const get = useCallback((trackId, lessonId) => byKey.get(`${trackId}/${lessonId}`), [byKey]);
  const isDone = useCallback((t, l) => get(t, l)?.status === "completed", [get]);

  // Une leçon est accessible si c'est la première du parcours ou si la précédente est validée
  const isUnlocked = useCallback(
    (track, index) => index === 0 || isDone(track.id, track.lessons[index - 1].id),
    [isDone]
  );

  const save = useCallback(async (row) => {
    const saved = await api.saveProgress(row);
    setRows((prev) => {
      const k = `${saved.track_id}/${saved.lesson_id}`;
      const rest = prev.filter((r) => `${r.track_id}/${r.lesson_id}` !== k);
      return [...rest, saved];
    });
    return saved;
  }, []);

  const trackStats = useCallback(
    (track) => {
      const done = track.lessons.filter((l) => isDone(track.id, l.id)).length;
      const nextIndex = track.lessons.findIndex((l) => !isDone(track.id, l.id));
      return { done, total: track.lessons.length, percent: Math.round((done / track.lessons.length) * 100), nextIndex };
    },
    [isDone]
  );

  const global = useMemo(() => {
    const total = TRACKS.reduce((n, t) => n + t.lessons.length, 0);
    const completed = rows.filter((r) => r.status === "completed");
    // série : nombre de jours consécutifs (jusqu'à aujourd'hui ou hier) avec au moins une leçon validée
    const days = new Set(completed.map((r) => (r.completed_at || r.updated_at || "").slice(0, 10)).filter(Boolean));
    let streak = 0;
    const d = new Date();
    const key = (x) => x.toISOString().slice(0, 10);
    if (!days.has(key(d))) d.setDate(d.getDate() - 1);
    while (days.has(key(d))) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
    const scores = completed.map((r) => r.quiz_score).filter((s) => typeof s === "number");
    return {
      total,
      done: completed.length,
      percent: total ? Math.round((completed.length / total) * 100) : 0,
      streak,
      avgScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    };
  }, [rows]);

  return (
    <ProgressContext.Provider value={{ rows, loaded, get, isDone, isUnlocked, save, trackStats, global, reload }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
