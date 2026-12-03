/**
 * Prepared for: Lin Shi (AI-assisted implementation; review before submission)
 * Date: 2026-12-02
 * This module connects browser components to the IMR Supabase project.
 * It reads the project URL and publishable key from environment variables.
 * It validates these settings before creating a client.
 * It reuses one client so authentication and database calls share a session.
 * It returns that client to the movie management functions.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

// Create the client lazily, only in the browser.
export function getSupabase(): SupabaseClient {
  if (typeof window === "undefined") {
    throw new Error("Use the Supabase browser client in a client component.");
  }
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      throw new Error("Missing Supabase URL or publishable key.");
    }
    client = createClient(url, key);
  }
  return client;
}
