# Pocket Assistant Manager Marketing Site

Static marketing landing page for the Pocket Assistant Manager app.

## Structure

- `index.html` – landing page markup
- `styles.css` – site styling with lightweight responsive layout
- `script.js` – navigation toggle + waitlist form handling
- `assets/app-icon.png` – reused application icon
- `assets/screenshot-*.png` – high-resolution iOS screenshots showcased on the site

## Local Preview

Serve the directory with any static file server, e.g.:

```bash
cd pocketassistantmanager-site
python3 -m http.server 3000
```

Then visit `http://localhost:3000`.

The waitlist form stores submissions in `localStorage` so you can confirm the interaction without a backend.
