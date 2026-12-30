(() => {
  "use strict";

  const config = Object.freeze({
    url: "https://ysxuxcnmhwqpsrljiexs.supabase.co",
    publishableKey: "sb_publishable_xRpdmRtQ5QD4x2r8d8nEcA_BZ2lwhbG"
  });

  window.SUPABASE_CONFIG = config;
  window.supabaseClient = null;

  if (
    config.url === "https://VOTRE-PROJET.supabase.co" ||
    config.publishableKey === "COLLER_LA_CLE_PUBLISHABLE_OU_ANON_ICI"
  ) {
    console.warn("Supabase n’est pas configuré : renseigne l’URL du projet et sa clé publique dans supabase-config.js.");
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error("Le client Supabase n’a pas été chargé. Vérifie la connexion au CDN Supabase.");
    return;
  }

  window.supabaseClient = window.supabase.createClient(config.url, config.publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
})();
