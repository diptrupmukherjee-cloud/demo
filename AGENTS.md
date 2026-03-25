# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This repository contains static HTML/CSS/JS web applications (vanilla, no frameworks or build tools). Feature branches contain the actual application code; `main` has only a placeholder README.

### Running the applications

Each feature branch is a standalone static web app. To serve any branch locally:

```
python3 -m http.server 4173
```

Then open `http://localhost:4173`. No build step, no `npm install`, no database, and no environment variables are required.

### Key branches

- `cursor/brand-onboarding-application-3e69` — Brand Onboarding Workspace (dashboard with workflow, checklist, search, localStorage)
- `cursor/brand-onboarding-application-e8bd` — Brand Onboarding Resource Tracker (simpler resource directory)

### Lint / Test / Build

There are no linters, test frameworks, or build steps configured. The apps are raw static files served directly.

### Notes

- State persistence uses browser `localStorage`. Clearing browser data resets all saved state.
- The port `4173` is suggested in the README on the `3e69` branch but any port works.
- To serve apps from multiple branches simultaneously, extract each branch's files to separate directories and serve on different ports.
