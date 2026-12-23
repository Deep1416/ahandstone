import type { Auth } from "firebase/auth";

/**
 * Web app config from the Firebase console. These values identify the project and are safe to publish;
 * access is controlled by Firebase Authentication settings, not by hiding them. Never add service account keys here.
 */
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** Without keys the account page falls back to its demo. */
export const firebaseEnabled = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);

let client: Promise<{ sdk: typeof import("firebase/auth"); auth: Auth }> | undefined;

/** Loads the SDK on first use, so only the account page pays for it. */
export function loadAuth() {
  client ??= (async () => {
    const [{ initializeApp }, sdk] = await Promise.all([import("firebase/app"), import("firebase/auth")]);
    const auth = sdk.initializeAuth(initializeApp(config), {
      persistence: [sdk.indexedDBLocalPersistence, sdk.browserLocalPersistence],
    });
    auth.useDeviceLanguage();
    const emulator = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR;
    if (emulator) sdk.connectAuthEmulator(auth, emulator, { disableWarnings: true });
    return { sdk, auth };
  })();
  client.catch(() => (client = undefined));
  return client;
}

const messages: Record<string, string> = {
  "auth/invalid-credential": "That email and password do not match. Try again or reset your password.",
  "auth/user-not-found": "That email and password do not match. Try again or reset your password.",
  "auth/wrong-password": "That email and password do not match. Try again or reset your password.",
  "auth/email-already-in-use": "An account with this email already exists. Sign in instead, or reset your password.",
  "auth/weak-password": "Please choose a stronger password.",
  "auth/password-does-not-meet-requirements": "Please choose a stronger password.",
  "auth/invalid-email": "Enter a full email address, like you@example.com.",
  "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
  "auth/user-disabled": "This account has been disabled. Please contact us.",
  "auth/network-request-failed": "We could not reach the sign-in service. Check your connection and try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/account-exists-with-different-credential": "This email is already registered. Sign in with your password instead.",
  "auth/operation-not-allowed": "This sign-in method is not switched on yet.",
  "auth/unauthorized-domain": "Sign-in is not enabled for this web address yet.",
  "auth/requires-recent-login": "For your security, please sign out, sign in again and then retry.",
};

/** Plain-language message, or an empty string when the person simply closed the Google window. */
export function authMessage(error: unknown) {
  const code = (error as { code?: string } | null)?.code ?? "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return "";
  return messages[code] ?? "Something went wrong. Please try again.";
}
