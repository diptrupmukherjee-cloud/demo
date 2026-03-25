# Brand Onboarding Workspace

A lightweight single-page application for organizing brand onboarding resources in one place.

## What it includes

- A quick-launch area for the most frequently used onboarding links
- A guided four-step onboarding workflow
- A searchable and filterable resource library
- A personal checklist for tracking onboarding progress
- Browser-saved notes and saved resources using local storage

## Included resources

The dashboard includes the onboarding links provided for:

- Trackers and assignments
- SOPs, guides, and checklists
- Forms and approvals
- Tools such as Predict and Salesuite
- Training material and supporting references

One item, **EPM Knowledge Center**, was included without a direct URL in the source list, so the app displays it as a reference entry instead of an openable link.

## Run locally

Because this is a static app, you can serve it with any simple file server. For example:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Files

- `index.html` - page structure
- `styles.css` - dashboard styling and responsive layout
- `app.js` - onboarding data, rendering logic, filters, checklist, notes, and saved state
