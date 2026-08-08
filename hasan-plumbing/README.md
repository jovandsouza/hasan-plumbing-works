# Hasan Plumbing Works — website

## Run it locally
```
npm install
npm run dev
```
Opens at http://localhost:5173

## Deploy for free
1. Push this folder to a new GitHub repo
2. Go to vercel.com → New Project → import the repo → Deploy
3. In Vercel: Project Settings → Domains → add the client's real domain
   (buy it from Namecheap/GoDaddy/Hostinger, then point DNS as Vercel instructs)

## Where to edit
- `src/App.jsx` — all text, services, hours, phone number, address
- `src/index.css` — colors, spacing, fonts (search for `--copper` / `--pipe-blue` to restyle)

Swap the phone number, address and hours at the top of `App.jsx` for any other
business — the rest of the layout is reusable.
