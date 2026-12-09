# Phani Kumar — Portfolio

A single-page personal portfolio built with React (Create React App) and plain CSS.

- **Live:** https://portfolio-2f1.pages.dev/
- **Hosting:** Cloudflare Pages (project `portfolio`)

## Run locally

```bash
npm install
npm start        # http://localhost:3000
```

## Build + deploy

```bash
npm run build
npx wrangler pages deploy build --project-name portfolio --branch React-portfolio
```

The photo lives at `src/img/me.jpg`. Edit copy and projects in `src/App.jsx`; styling is in `src/styles.css`.
