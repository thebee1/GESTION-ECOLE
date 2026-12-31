(() => {
  "use strict";

  const config = Object.freeze({
    url: "https://ysxuxcnmhwqpsrljiexs.supabase.co",
    publishableKey: "sb_publishable_xRpdmRtQ5QD4x2r8d8nEcA_BZ2lwhbG"
  });

  window.SUPABASE_CONFIG = config;
  window.supabaseClient = null;
  window.completeSchoolAccountRegistration = async function (payload) {
    if (!window.supabaseClient) {
      throw new Error("Le client Supabase est indisponible.");
    }
    const { data, error } = await window.supabaseClient.functions.invoke(
      "complete-account-registration",
      { body: payload }
    );
    if (error) {
      const responseBody = error.context?.clone
        ? await error.context.clone().json().catch(() => null)
        : null;
      if (typeof responseBody?.error === "string") throw new Error(responseBody.error);
      throw error;
    }
    if (!data || typeof data.email !== "string") {
      throw new Error("Le serveur n’a pas confirmé la création du compte.");
    }
    return data;
  };
  window.createSchoolStaffAccount = async function (payload) {
    if (!window.supabaseClient) {
      throw new Error("Le client Supabase est indisponible.");
    }
    const { data, error } = await window.supabaseClient.functions.invoke(
      "create-staff-account",
      { body: payload }
    );
    if (error) {
      const responseBody = error.context?.clone
        ? await error.context.clone().json().catch(() => null)
        : null;
      if (typeof responseBody?.error === "string") throw new Error(responseBody.error);
      throw error;
    }
    if (!data || typeof data.id !== "string" || typeof data.email !== "string") {
      throw new Error("Le serveur n’a pas confirmé la création du compte membre.");
    }
    return data;
  };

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
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
})();
