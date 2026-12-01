# itis3135-react

The Home, Introduction, Contract, and About pages of Michael Merino's ITIS 3135 course site
(Midnight Mustang), rebuilt in React with Vite and deployed on Vercel.

## How it's organized

| File | What it does |
|---|---|
| `index.html` | The one real HTML page. React draws everything inside `<div id="root">`. |
| `src/main.jsx` | Starts React and wraps the app in `BrowserRouter` so each page gets its own URL. |
| `src/App.jsx` | Shared layout: `Header` and `Footer` appear once, and `Routes` swaps the page in between. |
| `src/components/Header.jsx`, `Footer.jsx` | The same header and footer as `components/header.html` and `footer.html` on the regular site. |
| `src/pages/*.jsx` | One component per page, with the same content as the regular site. |
| `src/usePageTitle.js` | Updates the browser tab title when the page changes. |
| `src/styles/default.css` | The regular site's stylesheet (only the rules these pages use). |
| `public/images/` | Images, served as `/images/...`. |
| `vercel.json` | Sends every address to `index.html` so refreshing `/contract` doesn't 404 on Vercel. |

## Run it on your computer

Requires Node.js 20.19 or newer (`node --version`).

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Deploy

Push to GitHub, then on vercel.com: **Add New → Project → import `itis3135-react`**.
Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

Built with help from Claude (AI). Content and design copied from my own course site.
