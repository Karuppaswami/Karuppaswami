# Karuppaswami Kannan — Personal Portfolio Website

A fully responsive personal portfolio built with **React + Vite + Tailwind CSS**, supporting English/German language toggle and dark/light mode. Deployable to GitHub Pages.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| i18n | react-i18next (EN / DE) |
| Icons | react-icons (Devicons / Simple Icons) |
| Hosting | GitHub Pages via gh-pages |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Before You Deploy

### Add your profile photo

Place your photo as `public/profile.jpg` (or `profile.png` — update the path in `src/data/portfolioData.js`).

### Add Microsoft certifications / badges

1. Go to https://learn.microsoft.com/en-us/users/YOUR-USERNAME/transcript
2. Click each badge → Share → copy the Credly verification URL
3. Download the badge PNG and place it in `public/badges/`
4. Open `src/data/portfolioData.js` and fill in the `certifications` array:

```js
export const certifications = [
  {
    name: 'Microsoft Certified: Azure Administrator Associate',
    type: 'Certificate',
    issuer: 'Microsoft',
    date: 'March 2024',
    verifyUrl: 'https://learn.microsoft.com/...',
    badgeImage: '/badges/azure-admin.png',
  },
]
```

### Update your LinkedIn URL

In `src/data/portfolioData.js`, replace the `linkedin` value with your actual profile URL:

```js
linkedin: 'https://www.linkedin.com/in/YOUR-ACTUAL-SLUG',
```

---

## Deploy to GitHub Pages

### 1. Create a GitHub repository

Create a new repo at https://github.com/new (e.g. `personal-website`).

### 2. Update the base URL

In `vite.config.js`, set `base` to match your repo name:

```js
base: '/personal-website/',   // must match your GitHub repo name exactly
```

Also update `homepage` in `package.json`:

```json
"homepage": "https://Karuppaswami.github.io/personal-website"
```

### 3. Push your code

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Karuppaswami/personal-website.git
git push -u origin main
```

### 4. Deploy

```bash
npm run deploy
```

This builds the project and pushes the `dist/` folder to the `gh-pages` branch.

### 5. Enable GitHub Pages

In your GitHub repo → Settings → Pages → set Source to `gh-pages` branch, root `/`.

Your site will be live at: **https://Karuppaswami.github.io/personal-website**

---

## Customisation

All personal content is in **`src/data/portfolioData.js`** — edit that file to update any section.

Translations live in:
- `src/locales/en.json` — English UI strings
- `src/locales/de.json` — German UI strings

The About Me paragraphs are in the translation files (both languages pre-filled from your brief).

---

## Project Structure

```
├── public/
│   ├── profile.jpg          ← Add your profile photo here
│   └── badges/              ← Add certification badge PNGs here
├── src/
│   ├── components/          ← One file per section
│   ├── data/
│   │   └── portfolioData.js ← All personal content
│   ├── locales/
│   │   ├── en.json          ← English translations
│   │   └── de.json          ← German translations
│   ├── App.jsx
│   ├── i18n.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```
