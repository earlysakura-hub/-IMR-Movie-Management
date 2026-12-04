# IMR Movie Management

CPRG 306 Full-Stack Web Applications group assignment.

Frontend: Xzander Perez. Movie management and Zod validation: Adeeb. Database, authentication and integration: Lin Shi (AI-assisted work should be reviewed according to course policy).

## Setup

Use Node.js 22 or newer. Run `npm install` (the lockfile must be refreshed for Supabase), then copy .env.example to .env.local and enter the project's enabled Supabase publishable key. Never use or commit a service_role key or password. Run `npm test`, `npm run build`, and `npm run dev`.

The catalog requires a signed-in user. Ordinary users can view the catalog; admins can add, edit and delete. Real accounts and deployment are pending. See AUTHENTICATION.md and DEPLOYMENT.md for test steps. The integration branch has not yet passed a full build or browser test.
