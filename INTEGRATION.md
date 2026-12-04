# IMR database integration

These files are an AI-assisted draft for team review. The Next.js project was not yet present in the remote repository when this draft was prepared. The Supabase database was created separately. The TypeScript integration still needs to be installed and tested in the group's actual Next.js project.

1. Copy `lib/`, `hooks/`, and `components/AuthPanel.tsx` into the Next.js project root (or the corresponding folders inside `src/` if your app uses `src/`). Do not overwrite existing files without coordinating with the team.
2. From the Next.js project root, install the dependency with `npm install --save-exact @supabase/supabase-js` and commit the updated package.json and lockfile.
3. Create `.env.local` at the Next.js project root:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://mpmrizllouoodlbgesgw.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Get the publishable key from the IMR Supabase project dashboard (Connect or Settings > API Keys). Never put the secret or service_role key in browser code. Ensure `.env.local` is ignored by Git. Restart the development server after changing environment variables.

4. Import functions from `lib/movies.ts` (adjust the import path for your project). Call these in client component effects or event handlers, not while rendering or from server components. Await the functions and handle errors with try/catch. The login/logout helpers in `lib/auth.ts` already use the same `getSupabase()` client. See AUTHENTICATION.md.

| Function | Input | Output |
| --- | --- | --- |
| getMovies | None | Movie[] |
| addMovie | MovieInput | Movie |
| updateMovie | id, MovieInput | Movie |
| deleteMovie | id | void |

MovieInput: title (string), actors (string array), release_year (integer, 1888–2100). Movie includes id (UUID string) and created_at (ISO timestamp string). The CRUD helpers trim titles and actor names and reject blank inputs and invalid years. Also validate input using the form team's Zod schema for field-specific messages.

Database RLS requires sign-in for reading and a trusted app_metadata.role of admin for adding, editing and deleting. Login helpers and AuthPanel have been implemented. Real test accounts and integrated login tests are pending. Simulated database role tests passed on December 3, 2026. A publishable key by itself does not grant access. Do not disable RLS to test the integration.

Before submission: test as an admin, ordinary user, and signed-out user, run the Next.js build, review the comments and confirm accurate authorship and compliance with course requirements. Each team member must make their own meaningful commit.
