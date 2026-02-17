# Quality Certifications — Website

A professional B2B consulting website for Quality Certifications (a division of ByteLaw Partners).

Built with React + Vite.

---

## How to Run on a New Laptop

### Prerequisites

You need **Node.js** installed (version 18 or higher).

- Download from: https://nodejs.org (pick the LTS version)
- To check if you already have it, open a terminal and run:

```bash
node -v
```

If it prints a version number (e.g. `v18.17.0`), you're good.

---

### Steps

1. **Unzip** the project folder.

2. **Open a terminal** and navigate into the project folder:

```bash
cd quality-certifications
```

3. **Install dependencies** (this downloads all the libraries the project needs):

```bash
npm install
```

4. **Start the development server**:

```bash
npm run dev
```

5. **Open the site** — the terminal will show a URL like:

```
Local: http://localhost:5173/
```

Open that URL in your browser. Done!

---

## Build for Production

To create an optimized build for deploying to a real server:

```bash
npm run build
```

This creates a `dist/` folder with static HTML/CSS/JS files you can upload to any hosting provider (Netlify, Vercel, etc).

To preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```
quality-certifications/
├── index.html              ← Main HTML file
├── package.json            ← Dependencies & scripts
├── vite.config.js          ← Vite configuration
├── public/
│   └── favicon.svg         ← Browser tab icon
└── src/
    ├── main.jsx            ← App entry point
    ├── App.jsx             ← Router & page layout
    ├── index.css           ← Global styles & design tokens
    ├── components/
    │   ├── Navbar.jsx/css  ← Navigation bar
    │   └── Footer.jsx/css  ← Site footer
    └── pages/
        ├── Home.jsx/css    ← Homepage (sales page)
        ├── Services.jsx/css← Services page
        ├── About.jsx/css   ← About us page
        └── Contact.jsx/css ← Contact page with form
```

---

## Customization

- **Calendly link**: Search for `CALENDLY_URL` in the source files and replace `https://calendly.com` with your actual Calendly scheduling URL.
- **Colors**: Edit the CSS variables at the top of `src/index.css`.
- **Content**: Edit the text directly in the `.jsx` files under `src/pages/`.
