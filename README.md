# Siva Priya — Portfolio Website

Bold, dark-plum editorial portfolio for **Siva Priya** (Graphic Designer · Video Editor · Photographer), built with **React + Vite + Tailwind CSS + Framer Motion + Lenis**.

## Project Structure

```text
priya-site/
├── public/
│   ├── posters/                # Optimized WebP full (1600px) & thumb (600px) copies
│   ├── og-image.jpg            # 4-poster Open Graph collage preview
│   └── Siva-Priya-Resume.pdf   # Downloadable resume PDF
├── scripts/
│   └── process-posters.py      # Reusable poster processing pipeline
├── src/
│   ├── components/             # Hero, PosterGallery, Lightbox, About, Experience, SkillsTools, Services, Contact, Footer
│   ├── data/
│   │   ├── posters.json        # Auto-generated neutral poster manifest
│   │   └── profile.js          # Resume details, services, tools & contact config
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── netlify.toml
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding New Posters

1. Drop your new poster image(s) (`.png`, `.jpg`, `.jpeg`, `.webp`, `.tif`, or `.pdf`) into any subfolder inside `C:\priya portfolio\Posters`. Your original files are never modified, moved, or deleted.
2. Run the reusable processing script:

```bash
python scripts/process-posters.py
```

This automatically:
- Scans all subfolders in `C:\priya portfolio\Posters`
- Interleaves and deterministically shuffles posters into one unified gallery
- Writes neutral WebP files (`p-001.webp`, `p-001-thumb.webp`, etc.) into `public/posters/`
- Updates `src/data/posters.json` with exact width/height metadata
- Regenerates `public/og-image.jpg`

*(Optional flags: `--source <path> --out <path> --json <path> --og <path> --seed <int>`.)*

> **Note:** PDF page-1 conversion requires PyMuPDF (`pip install pymupdf`).

## Contact Form (Formspree)

The contact form opens the visitor's default email app (`mailto:`) by default. To enable direct submissions via Formspree, set `formspreeEndpoint` in `src/data/profile.js`:

```js
formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
```

## Deployment (Netlify)

Configured via `netlify.toml` (`npm run build`, publish directory `dist`). Ready to connect to Netlify when you are ready to deploy.
