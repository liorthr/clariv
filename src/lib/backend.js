// Choisit automatiquement la base de données :
// - Supabase si VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY sont définies
// - sinon un « mode démo » qui enregistre tout dans le navigateur (pour tester sans serveur)
import { createSupabaseBackend } from "./supabaseBackend.js";
import { createDemoBackend } from "./demoBackend.js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isDemo = !(url && key);
export const api = isDemo ? createDemoBackend() : createSupabaseBackend(url, key);
