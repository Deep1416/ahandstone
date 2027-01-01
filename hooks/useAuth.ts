"use client";
import type { User } from "firebase/auth";
import { useCallback, useEffect, useState } from "react";
import { authMessage, loadAuth } from "@/lib/firebase";

export interface Account { name: string; email: string; verified: boolean }
type State = { status: "loading" } | { status: "error"; message: string } | { status: "out" } | { status: "in"; account: Account };

const toState = (user: User | null): State =>
  user ? { status: "in", account: { name: user.displayName ?? "", email: user.email ?? "", verified: user.emailVerified } } : { status: "out" };

export function useAuth() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    loadAuth()
      .then(({ sdk, auth }) => {
        if (!gone) stop = sdk.onAuthStateChanged(auth, (user) => setState(toState(user)));
      })
      .catch((e) => !gone && setState({ status: "error", message: authMessage(e) }));
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const { sdk, auth } = await loadAuth();
    const { user } = await sdk.createUserWithEmailAndPassword(auth, email, password);
    // The account exists from here on, so a failed name or email step must not look like a failed sign-up.
    await Promise.allSettled([sdk.updateProfile(user, { displayName: name }), sdk.sendEmailVerification(user)]);
    setState(toState(user));
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { sdk, auth } = await loadAuth();
    await sdk.signInWithEmailAndPassword(auth, email, password);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const { sdk, auth } = await loadAuth();
    await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider(), sdk.browserPopupRedirectResolver);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const { sdk, auth } = await loadAuth();
    await sdk.sendPasswordResetEmail(auth, email).catch((e: { code?: string }) => {
      if (e.code !== "auth/user-not-found") throw e; // Do not reveal who has an account.
    });
  }, []);

  const resendVerification = useCallback(async () => {
    const { sdk, auth } = await loadAuth();
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    setState(toState(auth.currentUser));
    if (!auth.currentUser.emailVerified) await sdk.sendEmailVerification(auth.currentUser);
  }, []);

  const updateName = useCallback(async (name: string) => {
    const { sdk, auth } = await loadAuth();
    if (!auth.currentUser) return;
    await sdk.updateProfile(auth.currentUser, { displayName: name });
    setState(toState(auth.currentUser));
  }, []);

  const signOut = useCallback(async () => {
    const { sdk, auth } = await loadAuth();
    await sdk.signOut(auth);
  }, []);

  /** A fresh token proving who is signed in, or an empty string. */
  const getToken = useCallback(async () => (await loadAuth()).auth.currentUser?.getIdToken() ?? "", []);

  const deleteAccount = useCallback(async () => {
    const { sdk, auth } = await loadAuth();
    if (auth.currentUser) await sdk.deleteUser(auth.currentUser);
  }, []);

  return { state, signUp, signIn, signInWithGoogle, resetPassword, resendVerification, updateName, signOut, getToken, deleteAccount };
}
