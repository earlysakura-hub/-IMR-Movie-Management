# Integration and deployment checklist

Review date: 2026-12-03

## Before merging

- Confirm the Next.js project is in main and locate its app, components, lib, and hooks directories. Move the integration files to the corresponding source directory if needed.
- Install the Supabase client with npm install --save-exact @supabase/supabase-js and commit package.json and the lockfile.
- Follow INTEGRATION.md for .env.local. Do not commit the file or any passwords, secret keys, or service_role keys.
- Use AuthPanel and useAuth in client components. Clear the movie list when the user signs out; do not display stale results from an earlier session.
- Connect the movie form and list to the CRUD helpers. Keep the Zod form validation and field-specific messages.
- Review the course's attribution requirements and confirm each group member's own meaningful contribution.

## Local checks

Run npm ci (after the lockfile is updated), npx tsc --noEmit, and npm run build from the integrated project root. Then run npm run dev and complete the acceptance tests in AUTHENTICATION.md.

Database-only simulated role tests on December 3 passed for admin CRUD, ordinary user read-only, and anonymous access denial; they do not establish that actual login, TypeScript compilation, or browser integration works.

## Vercel

Once main contains the integrated runnable project, import the GitHub repository into Vercel, use the Next.js framework preset, and select the directory containing package.json as the root directory. In the project environment variables, configure:

- NEXT_PUBLIC_SUPABASE_URL = https://mpmrizllouoodlbgesgw.supabase.co
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = the enabled publishable key from the Supabase dashboard

Configure the intended deployment environments and deploy. For changes to environment variables, trigger a new deployment. Do not use a service_role key in the browser.

Test the deployed URL using real authorized accounts. Submit the GitHub repository link and deployed website link to Brightspace (one submission per group). If accounts are required for marking, provide credentials privately as instructed by the instructor, never in the public repository.

No Vercel project has been created or deployed yet.
