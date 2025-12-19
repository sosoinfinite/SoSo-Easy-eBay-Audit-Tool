// This service handles Firebase interactions by looking for global variables
// injected by the environment (__firebase_config, __initial_auth_token, __app_id).

declare global {
  interface Window {
    firebase: any;
    __firebase_config?: any;
    __initial_auth_token?: string;
    __app_id?: string;
  }
}

let db: any = null;
let auth: any = null;
let isInitialized = false;

export const initializeFirebase = async () => {
  if (isInitialized) return;

  try {
    if (typeof window !== 'undefined' && window.firebase && window.__firebase_config) {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(window.__firebase_config);
      }
      
      auth = window.firebase.auth();
      db = window.firebase.firestore();

      if (window.__initial_auth_token) {
        await auth.signInWithCustomToken(window.__initial_auth_token);
      } else {
        await auth.signInAnonymously();
      }
      
      isInitialized = true;
      console.log("Firebase initialized successfully.");
    } else {
        console.warn("Firebase globals not found. Running in offline/demo mode.");
    }
  } catch (error) {
    console.error("Firebase initialization error:", error);
  }
};

export const saveLeadToFirestore = async (email: string) => {
  if (!isInitialized) await initializeFirebase();

  if (!db || !window.__app_id) {
    console.log("Mocking DB save for email:", email);
    return;
  }

  try {
    const collectionPath = `/artifacts/${window.__app_id}/public/data/leads`;
    await db.collection(collectionPath).add({
      email: email,
      timestamp: window.firebase.firestore.FieldValue.serverTimestamp(),
      source: 'ebay-expert-audit-tool',
    });
    console.log("Lead saved to Firestore.");
  } catch (error) {
    console.error("Error saving lead:", error);
  }
};