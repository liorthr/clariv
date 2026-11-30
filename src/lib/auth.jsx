import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "./backend.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = chargement
  const [profile, setProfile] = useState(null);

  const refreshProfile = useCallback(async () => {
    try {
      setProfile(await api.getProfile());
    } catch {
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    api.auth.getSession().then((s) => setSession(s || null));
    return api.auth.onChange((s) => setSession(s || null));
  }, []);

  useEffect(() => {
    if (session) refreshProfile();
    else if (session === null) setProfile(null);
  }, [session, refreshProfile]);

  return (
    <AuthContext.Provider value={{ session, user: session?.user || null, profile, refreshProfile, loading: session === undefined }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
