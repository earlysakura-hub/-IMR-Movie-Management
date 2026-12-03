"use client";

/**
 * Prepared for: Lin Shi (AI-assisted implementation; review before submission)
 * Date: 2026-12-02
 * This component provides a simple sign-in and sign-out interface.
 * It collects an email address and password from the user.
 * It calls the authentication helpers and displays the current session status.
 * It shows loading and error messages during authentication requests.
 * It renders an account role or a sign-in form based on the session.
 */
import { useState, type FormEvent } from "react";
import { signIn, signOut } from "../lib/auth";
import { useAuth } from "../hooks/useAuth";

export default function AuthPanel() {
  const { user, isAdmin, loading, error: setupError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Submit credentials without reloading the page.
  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await signIn(email, password);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await signOut();
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-out failed.");
    } finally {
      setBusy(false);
    }
  }

  // Let the frontend team place this panel in its own layout.
  if (loading) return <p>Checking session...</p>;
  if (setupError) return <p role="alert">{setupError}</p>;

  return (
    <section className="space-y-3 rounded-lg border p-4">
      {user ? (
        <div className="space-y-2">
          <p>Signed in as {user.email}</p>
          <p>Role: {isAdmin ? "Administrator" : "User"}</p>
          <button type="button" disabled={busy} onClick={handleSignOut}
            className="rounded bg-slate-700 px-4 py-2 text-white disabled:opacity-50">
            {busy ? "Signing out..." : "Sign out"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSignIn} className="space-y-3">
          <h2 className="text-lg font-semibold">Sign in</h2>
          <label className="block">
            Email
            <input className="block w-full rounded border p-2" type="email"
              autoComplete="email" required disabled={busy} value={email}
              onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="block">
            Password
            <input className="block w-full rounded border p-2" type="password"
              autoComplete="current-password" required disabled={busy} value={password}
              onChange={(event) => setPassword(event.target.value)} />
          </label>
          <button type="submit" disabled={busy}
            className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50">
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      )}
      {error && <p role="alert" className="text-red-600">{error}</p>}
    </section>
  );
}
