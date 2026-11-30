// Choisit automatiquement où sont enregistrées les données :
// - l'API Cloudflare (/api) si elle répond et que la base D1 est branchée → mode normal
// - sinon un « mode démo » qui enregistre tout dans le navigateur (pour tester sans serveur)
import { createApiBackend } from "./apiBackend.js";
import { createDemoBackend } from "./demoBackend.js";

let mode = "loading";
const ready = (async () => {
  if (import.meta.env.VITE_FORCE_DEMO === "true") return (mode = "demo");
  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    const data = await res.json();
    mode = data.ok && data.db ? "api" : "demo";
  } catch {
    mode = "demo";
  }
  return mode;
})();

let impl = null;
const getImpl = async () => {
  await ready;
  if (!impl) impl = mode === "api" ? createApiBackend() : createDemoBackend();
  return impl;
};

export const backendReady = ready;
export const isDemoMode = () => mode === "demo";

// Objet « api » utilisable partout : chaque appel attend que le mode soit connu
function proxy(pathParts = []) {
  return new Proxy(function () {}, {
    get(_t, prop) {
      if (prop === "then") return undefined;
      return proxy([...pathParts, prop]);
    },
    apply(_t, _this, args) {
      return getImpl().then((b) => {
        let target = b;
        let parent = b;
        for (const p of pathParts) {
          parent = target;
          target = target[p];
        }
        if (typeof target !== "function") throw new Error(`Fonction indisponible : ${pathParts.join(".")}`);
        return target.apply(parent, args);
      });
    },
  });
}

export const api = proxy();
