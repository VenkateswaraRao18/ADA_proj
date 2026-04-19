/**
 * Botpress Cloud Webchat v3.6
 * Loads inject script first, then your bot bundle from bpcontent.cloud.
 * Replace the bundle URL if you publish a new bot version in Botpress.
 */
(function loadBotpressWebchat() {
  const INJECT_URL = "https://cdn.botpress.cloud/webchat/v3.6/inject.js";
  const BUNDLE_URL =
    "https://files.bpcontent.cloud/2026/04/19/19/20260419194317-MYP1VSUI.js";

  const inject = document.createElement("script");
  inject.src = INJECT_URL;
  inject.async = true;
  inject.onload = () => {
    const bundle = document.createElement("script");
    bundle.src = BUNDLE_URL;
    bundle.defer = true;
    document.body.appendChild(bundle);
  };
  inject.onerror = () => {
    console.warn("Botpress inject script failed to load.");
  };
  document.body.appendChild(inject);
})();
