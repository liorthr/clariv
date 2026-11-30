import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, backendReady } from "./backend.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = chargement
  const [profile, setProfile] = useState(null);
  const [mode, setMode] = useState("loading");

  const refreshProfile = useCallback(async () => {
    try {
      setProfile(await api.getProfile());
    } catch {
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    backendReady.then(setMode);
    api.auth
      .getSession()
      .then((s) => setSession(s || null))
      .catch(() => setSession(null));
    const unsub = api.auth.onChange((s) => setSession(s || null));
    return () => {
      Promise.resolve(unsub).then((fn) => typeof fn === "function" && fn());
    };
  }, []);

  useEffect(() => {
    if (session) refreshProfile();
    else if (session === null) setProfile(null);
  }, [session, refreshProfile]);

  return (
    <AuthContext.Provider value={{ session, user: session?.user || null, profile, refreshProfile, loading: session === undefined, mode }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
