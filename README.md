# Todo App

This repository contains a minimal single‑page todo application written with vanilla
HTML, CSS, and JavaScript. The app is intentionally small to demonstrate how
plain‑JavaScript can be structured in a modular, testable way.

## Local Development

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Run the dev server** (the app is served via a simple static file server
   in this example)
   ```bash
   pnpm dev
   ```

3. Open your browser to the URL printed by the dev server (usually
   `http://localhost:3000`).

## Production Build

The project uses a minimal build step that simply copies the static assets to a
`dist/` folder. Run:

```bash
pnpm build
```

The `dist/` directory contains a ready‑to‑serve version of the app.

## Architecture

- **index.html** – The main entry point.
- **styles.css** – Minimal CSS with only selectors used by the HTML.
- **script.js** – All logic is split into pure functions for loading, saving,
  and rendering todos. No IIFE; everything is top‑level or wrapped in
  an `init()` that is called on `DOMContentLoaded`.
- **package.json** – Contains only required scripts and is strict JSON.

## Testing

The code is designed for unit testing. A test harness can import the
functions from `script.js` and exercise them with a fake DOM if needed.

## License

MIT © 2026
