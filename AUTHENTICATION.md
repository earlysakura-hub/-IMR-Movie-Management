# Authentication integration

This AI-assisted draft uses Supabase email/password authentication and the same browser client as the movie CRUD helpers. It does not require a separate password database or expose a service role key.

- Render the default export from `components/AuthPanel.tsx` in the team's layout or login page.
- Use `useAuth()` from `hooks/useAuth.ts` in a client component to obtain `user`, `loading`, `error` and `isAdmin`.
- Load movies only once a user is signed in. Clear movie state when the user signs out. Show Add, Edit and Delete only for administrators.
- Treat the role displayed by the hook as a UI hint. Supabase row-level security is the actual authorization boundary.
- Create test accounts in the Supabase dashboard under Authentication > Users. Assign the admin role only through a trusted administrative operation on app_metadata; never allow users to set their own role. After a role change, sign out and back in to refresh the token.
- Keep passwords out of GitHub and share test credentials privately with the team and instructor as needed.
- Install the pinned Supabase JavaScript dependency and set the environment variables described in INTEGRATION.md before testing.

## Acceptance tests (not yet executed in the web app)

1. Signed-out users cannot read or modify movies.
2. An ordinary signed-in user can read but cannot add, edit or delete.
3. An admin can read, add, edit and delete.
4. Invalid credentials display an error.
5. Reloading a signed-in page restores the session; signing out removes access.
6. Direct database requests cannot bypass the RLS policies even if management buttons are manipulated.
7. The integrated Next.js project builds without TypeScript errors.

The frontend team still needs to integrate the panel and hook into the actual Next.js application. No user accounts or passwords are created by this commit.
