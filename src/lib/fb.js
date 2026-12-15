// Firebase is loaded only on pages that need it, and only when keys exist.
const cfg = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY,
  authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
  appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
};
export const configured = Boolean(cfg.apiKey && cfg.projectId);
let app;
export async function getApp() {
  if (!app) {
    const { initializeApp, getApps } = await import('firebase/app');
    app = getApps()[0] || initializeApp(cfg);
  }
  return app;
}
export async function getDb() {
  const { getFirestore } = await import('firebase/firestore');
  return getFirestore(await getApp());
}
