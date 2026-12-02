# IMR database integration

These files are an AI-assisted draft for team review. The Next.js project was not yet present in the remote repository when this draft was prepared. The Supabase database was created separately. The TypeScript integration still needs to be installed and tested in the group's actual Next.js project.

1. Copy `lib/` into the Next.js project root (or `src/lib/` if your app uses `src/`). Do not overwrite existing files without coordinating with the team.
2. From the Next.js project root, install the dependency with `npm install --save-exact @supabase/supabase-js` and commit the updated package.json and lockfile.
3. Create `.env.local` at the Next.js project root:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://mpmrizllouoodlbgesgw.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Get the publishable key from the IMR Supabase project dashboard (Connect or Settings > API Keys). Never put the secret or service_role key in browser code. Ensure `.env.local` is ignored by Git. Restart the development server after changing environment variables.

4. Import functions from `lib/movies.ts` (adjust the import path for your project). Call these in client component effects or event handlers, not while rendering or from server components. Await the functions and handle errors with try/catch. Use the same `getSupabase()` client for future login/logout.

| Function | Input | Output |
| --- | --- | --- |
| getMovies | None | Movie[] |
| addMovie | MovieInput | Movie |
| updateMovie | id, MovieInput | Movie |
| deleteMovie | id | void |

MovieInput: title (string), actors (string array), release_year (integer, 1888–2100). Movie includes id (UUID string) and created_at (ISO timestamp string). Trim input and validate it using the form team's Zod schema before calling CRUD functions.

Database RLS requires sign-in for reading and a trusted app_metadata.role of admin for adding, editing and deleting. Login and test accounts have not been implemented yet. A publishable key by itself does not grant access. Do not disable RLS to test the integration.

Before submission: test as an admin, ordinary user, and signed-out user, run the Next.js build, review the comments and update authorship according to course requirements. Each team member must make their own meaningful commit.
