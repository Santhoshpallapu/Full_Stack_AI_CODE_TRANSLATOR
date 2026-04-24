# AI-Powered Smart Code Translator

This project now runs as a deployable full-stack app inside `part1_initial_code`:

- `part1_initial_code/client`: React + Vite frontend
- `part1_initial_code/server`: Express API that can also serve the built frontend

## Quick Start

1. Copy `part1_initial_code/server/.env.example` to `part1_initial_code/server/.env`.
2. Copy `part1_initial_code/client/.env.example` to `part1_initial_code/client/.env` if you want custom frontend env values.
3. Install dependencies in both folders:
   - `npm install` inside `part1_initial_code/server`
   - `npm install` inside `part1_initial_code/client`
4. Start the backend with `npm run dev` in `part1_initial_code/server`.
5. Start the frontend with `npm run dev` in `part1_initial_code/client`.

## Production Build

1. Run `npm run build` in `part1_initial_code/client`.
2. Run `npm start` in `part1_initial_code/server`.
3. The server will expose the API and serve the built frontend from the same Node process.

## Vercel CLI Deploy

Use this flow if you want to deploy from this folder directly instead of relying on the current Git repo root.

1. Open a terminal in `C:\Users\palla\Downloads\AI-Powered-Smart-Code-Translator--main`.
2. Install the Vercel CLI if needed:
   - `npm i -g vercel`
3. Log in:
   - `vercel login`
4. Link this folder to a Vercel project:
   - `vercel link`
5. Add the server environment variables in Vercel:
   - `vercel env add MONGO_URI`
   - `vercel env add JWT_SECRET`
   - `vercel env add CLIENT_URL`
   - `vercel env add GOOGLE_API_KEY`
   - `vercel env add GOOGLE_MODEL_NAME`
   - `vercel env add NODE_ENV`
6. Add the optional client environment variable only if you need Google login:
   - `vercel env add VITE_GOOGLE_CLIENT_ID`
7. Do not set `VITE_API_URL` for Vercel unless you want to use an external backend. Leaving it unset makes the frontend use `/api` on the same deployed domain.
8. Deploy a preview build:
   - `vercel`
9. Deploy to production:
   - `vercel --prod`

Recommended Vercel environment values:

- `NODE_ENV=production`
- `GOOGLE_MODEL_NAME=gemini-2.0-flash`
- `CLIENT_URL=https://your-project-name.vercel.app`

After the first deploy, update `CLIENT_URL` to the real Vercel domain shown by Vercel if the generated URL differs from your initial guess.

## Notes

- If `MONGO_URI` is not set or MongoDB is unavailable, authentication falls back to in-memory local mode.
- If `GOOGLE_API_KEY` is not set or the configured Gemini model is unavailable, code-analysis endpoints return a deterministic local fallback response instead of failing.
- Do not deploy the local `.env` files that contain secrets. Use the provided `.env.example` files as templates.
