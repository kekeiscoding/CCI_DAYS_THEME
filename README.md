# CCI Days — Nexus Protocol

An interactive event concept website for the College of Computing and Informatics. The guided experience introduces the Nexus, the three program factions, and the three-day storyline:

**The founding story → Algorithm Archons / Circuit Vanguard / Nexus Strategists → Initialization → Overclock → Singularity.**

## Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import `kekeiscoding/CCI_DAYS_THEME`.
2. Keep the **Root Directory** at the repository root (`./`).
3. Use the **Other** framework preset. The included `vercel.json` sets the output directory to `dist` and disables the build command.
4. Click **Deploy**.

No environment variables, API keys, backend, or dependency installation are required. Do not set the root directory to `dist`: the repository-root `vercel.json` already points to it. Subsequent pushes to `main` can deploy automatically after connecting the repository to a Vercel project.

Configuration reference: [Vercel static project configuration](https://vercel.com/docs/project-configuration/vercel-json).

## Run locally

From the repository root, use Python 3:

```sh
python -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`.

## Validate deployment files

With Node.js 18 or later installed:

```sh
node scripts/check.mjs
```

This checks JavaScript syntax, the deployment configuration, local image references, and essential entry files.

## Files

```text
dist/
  index.html       # Accessible page structure and navigation
  style.css        # Responsive layouts and visual identity
  app.js           # Story, factions, chapter transitions and ambient audio
  assets/          # CCI logo and flat 2D theme artwork
scripts/check.mjs  # Dependency-free deployment checks
vercel.json        # Vercel configuration
```

## Editing the experience

- Update the `views` object in `dist/app.js` to edit the storyline, team identities, and guided chapter content.
- Update the CSS variables in `dist/style.css` to change colors and typography.
- Keep image paths relative to `dist/` and preserve filename capitalization for Linux hosting.
- Orbitron and Rajdhani load from Google Fonts, with local fallback fonts when unavailable.
- Ambient audio is off by default and starts only when a visitor enables it.

This is a theme and storyline concept site. Dates, activity schedules, championship rules, and live standings are not included. The Vercel deployment is a standalone static site and does not inherit the private ChatGPT sign-in gate of the original Sites preview.

CCI logo supplied by the project owner. Theme artwork created for this event concept. No license for unrelated reuse of the logo is implied.
