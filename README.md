# Dancan Mbuvi — Portfolio

Personal portfolio site built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to the `dist` folder.

## Deploy

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Dancanmutuku/YOUR_REPO_NAME.git
git push -u origin main
```

### Deploy on Netlify

1. Go to https://app.netlify.com and log in.
2. Click "Add new site" → "Import an existing project".
3. Connect your GitHub account and select this repository.
4. Build settings (already configured in `netlify.toml`, Netlify should detect automatically):
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site".

Every push to `main` will automatically redeploy.

## Editing content

All text content (experience, skills, projects) lives in `src/data.js` —
edit that file to update anything without touching component code.
