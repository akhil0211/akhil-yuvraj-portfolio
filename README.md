# Akhil Yuvraj — Portfolio

A responsive Next.js portfolio designed as a static site for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static website is exported to the `out/` directory.

## Deploy to GitHub Pages

1. Create a GitHub repository named exactly `akhil-yuvraj-portfolio`. The configured base path and asset links use this repository name.
2. Upload the contents of this project to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml`.
6. Commit and push to the `main` branch. GitHub Actions will build and publish the site.

### GitHub Actions workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Next.js static export to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm install
      - name: Build static site
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

## Important GitHub Pages note

This project uses Next.js static export (`output: "export"`), so it does not need a Node.js server at runtime. It avoids server-only features such as API routes, server actions, and dynamic server rendering. The current project uses static content and client-free navigation, which is suitable for GitHub Pages.

The project is configured for the project URL `https://USERNAME.github.io/akhil-yuvraj-portfolio/`. If you rename the repository, update `repoName` in `next.config.mjs` and `assetBase` in `app/page.tsx` to match. A user-site repository named `USERNAME.github.io` should use an empty base path in both places.

## Before publishing — verify these details

- The resume is included as a DOCX download. If you want a PDF download too, add your final PDF to `public/` and update the link.
- The LinkedIn Learning and EY course names are listed from your resume. Add links to the actual certificate folder or credential pages only after confirming the URLs.
- Confirm the displayed phone, email, LinkedIn URL and education details before making the site public.
- The location is shown as “India” in the contact area to avoid publishing a more specific location than needed.
