# FoodieExpress – Deployment Guide

## Project Structure

```
foodieexpress/
├── index.html            ← Home page (Practical 1)
├── menu.html             ← Menu grid + DOM (Practical 2)
├── interactive-menu.html ← Category filter (Practical 7)
├── login.html            ← Login & Register (Practical 3)
├── validation.html       ← Form Validation (Practical 5)
├── hoisting-demo.html    ← JS Hoisting/Scope (Practical 6)
├── css/
│   └── style.css         ← Shared design system
└── js/
    └── shared-nav.js     ← Shared navbar component
```

---

## Option 1 — GitHub Pages (Free, Recommended for Students)

1. Create a free account at https://github.com
2. Create a new **public** repository (e.g. `foodieexpress`)
3. Upload all your files keeping the folder structure intact
4. Go to **Settings → Pages → Branch: main → / (root) → Save**
5. Your site will be live at:  
   `https://<your-username>.github.io/foodieexpress/`

**Using Git commands:**
```bash
git init
git add .
git commit -m "Initial commit – FoodieExpress"
git remote add origin https://github.com/YOUR_USERNAME/foodieexpress.git
git push -u origin main
```
Then enable Pages in repo Settings.

---

## Option 2 — Netlify (Free, Drag & Drop)

1. Go to https://netlify.com and sign up free
2. Drag and drop your entire `foodieexpress/` folder onto the Netlify dashboard
3. Your site is instantly live with a URL like `https://random-name.netlify.app`
4. Optional: connect your GitHub repo for automatic deploys on every push

---

## Option 3 — Vercel (Free)

1. Go to https://vercel.com and sign up with GitHub
2. Click **New Project → Import** your GitHub repo
3. Framework: **Other** (static HTML)
4. Click Deploy — live in ~30 seconds

---

## Option 4 – Local Testing

Open any HTML file directly in your browser, or use VS Code Live Server:

```bash
# Install Live Server extension in VS Code, then:
# Right-click index.html → Open with Live Server
```

Or use Python's built-in server:
```bash
cd foodieexpress
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

---

## Notes for FSDL Submission

- All practicals are linked from the navbar on every page
- Each page footer identifies which practical it covers
- No server or backend needed — pure HTML/CSS/JS
- All external resources (fonts) load from Google CDN

---

*Built with HTML5, CSS3 (custom design system), and vanilla JavaScript.*
