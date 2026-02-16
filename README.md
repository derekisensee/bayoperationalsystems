# Bay Operational Systems Website

Single-page static marketing site for Bay Operational Systems.

## Local Preview

From the project root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Project Files

- `index.html`: page structure and content
- `styles.css`: styling and responsive layout
- `script.js`: footer year update
- `instructions.md`: source business/content brief

## Deployment (Netlify)

Use Netlify web UI:

1. Add new site -> Import an existing project
2. Connect GitHub and select repository `bayoperationalsystems`
3. Build command: leave blank
4. Publish directory: `/` (root)
5. Deploy site

Custom domain mapping is intentionally deferred.
