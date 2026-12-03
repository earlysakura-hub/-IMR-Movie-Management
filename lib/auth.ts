/**
 * Prepared for: Lin Shi (AI-assisted implementation; review before submission)
 * Date: 2026-12-02
 * This module handles email and password authentication for the movie application.
 * It accepts login credentials from a client component and sends them to Supabase Auth.
 * It uses the shared browser client to preserve the authenticated session.
 * It exposes the current user and identifies administrators using trusted app metadata.
 * It returns user data or throws errors for the interface to display.
 */
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "./supabase";

// Authenticate an existing account.
export async function signIn(email: string, password: string): Promise<User> {
  const { data, error } = await getSupabase().auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error || !data.user) {
    throw new Error("Unable to sign in. Check your email and password.");
  }
  return data.user;
}

// End the current browser session.
export async function signOut(): Promise<void> {
  const { error } = await getSupabase().auth.signOut({ scope: "local" });
  if (error) throw new Error(error.message);
}

// Read the user from Supabase Auth, not from user-editable metadata.
export async function getCurrentUser(): Promise<User | null> {
  const { data, error } = await getSupabase().auth.getUser();
  if (error) {
    if (error.name === "AuthSessionMissingError") return null;
    throw new Error(error.message);
  }
  return data.user;
}

// For UI visibility only. Database RLS enforces actual authorization.
export function isAdmin(user: User | null): boolean {
  return user?.app_metadata?.role === "admin";
}
