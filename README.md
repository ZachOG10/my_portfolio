# Aondowase Zachariah Ushahemba: Portfolio

A responsive personal portfolio built with plain HTML5, CSS3 and JavaScript. No frameworks, no build step.

## Structure

```text
portfolio/
├── index.html
├── css/styles.css
├── js/script.js
├── favicon.ico                <- fallback tab icon for older browsers
├── assets/
│   ├── profile-photo.jpg      <- your photograph
│   ├── cv.pdf                 <- your CV (includes the Saiket Systems internship)
│   ├── favicon.svg            <- browser tab icon (AZ monogram)
│   ├── apple-touch-icon.png   <- icon when saved to a phone home screen
│   └── photo-placeholder.svg  <- temporary fallback, safe to delete later
└── README.md
```

## Before you deploy

1. Replace `assets/profile-photo.jpg` or `assets/cv.pdf` any time; keep the file names and nothing else changes.
2. Check the Skills levels and Learning Journey in `index.html` and keep them honest as you grow.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Update content

- **Colours:** edit the variables at the top of `css/styles.css`.
- **New project:** copy an `<article class="card project">` block in the Projects section.
- **Learning journey:** add an `<li class="step">` at the bottom of the timeline. Move the `current` class to the newest step.

## Deploy to GitHub

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/ZachOG10/<repo-name>.git
git push -u origin main
```

## Deploy to Render (static site)

1. In Render, choose **New > Static Site** and connect the GitHub repository.
2. Build command: leave empty.
3. Publish directory: `.`
4. Click **Create Static Site**. Every push to `main` redeploys automatically.

## Pre-launch checklist

- [ ] Every navigation link scrolls to its section
- [ ] All four GitHub links open the right repositories
- [ ] https://pivot-spend.onrender.com loads (free Render apps can take a minute to wake)
- [ ] CV downloads and opens
- [ ] Photo displays and the placeholder note is hidden
- [ ] Mobile menu works on a phone-width screen
- [ ] Tested in Chrome, Firefox, Safari and Edge
