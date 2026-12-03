"use client";

/**
 * Prepared for: Lin Shi (AI-assisted implementation; review before submission)
 * Date: 2026-12-02
 * This hook tracks the current Supabase session for React client components.
 * It subscribes to authentication events after the component mounts.
 * It updates the current user when a session changes or is cleared.
 * It derives administrator status for displaying management controls.
 * It returns authentication state and releases the subscription when unmounted.
 */
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "../lib/supabase";
import { isAdmin } from "../lib/auth";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Listen for the initial session, login, logout and token refresh.
  useEffect(() => {
    try {
      const { data: { subscription } } = getSupabase().auth.onAuthStateChange(
        (_event, session) => {
          setUser(session?.user ?? null);
          setLoading(false);
        }
      );
      return () => subscription.unsubscribe();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication setup failed.");
      setLoading(false);
    }
  }, []);

  return { user, loading, error, isAdmin: isAdmin(user) };
}
