import "server-only";

const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
const base = emulator ? `http://${emulator}/identitytoolkit.googleapis.com` : "https://identitytoolkit.googleapis.com";

/** Asks Firebase who a sign-in token belongs to. Resolves to an empty string when it is missing, wrong or cannot be checked. */
export async function userId(token: string | undefined): Promise<string> {
  if (!token) return "";
  try {
    const response = await fetch(`${base}/v1/accounts:lookup?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    const id = response.ok ? (await response.json()).users?.[0]?.localId : "";
    return typeof id === "string" ? id : "";
  } catch {
    return "";
  }
}
