# APIverse

**See It. Try It. Understand It.**

A frontend-only React playground to learn APIs by building requests, sending real `fetch()` calls, and inspecting responses. No backend, no login, no database.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`

## Commands

```powershell
npm run build     # build to dist/
npm run preview   # preview build
npm run lint      # check code
```

## Deploy

Vercel / Netlify:

- Build command: `npm run build`
- Output folder: `dist`

`npx vercel` then `npx vercel --prod` also works.

## Pages

`/` · `/playground` · `/http-methods` · `/request-builder` · `/json-lab` · `/integration-lab` · `/errors` · `/auth-lab`

## Note

Simulator data saves in browser LocalStorage (`apiverse_*`). Real requests use browser Fetch and are clearly labeled.

Built by **Sudhir Maurya**.
