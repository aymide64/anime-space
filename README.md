# anime-space

React + Vite app configured for deployment to GitHub Pages in the `anime-space` repository.

## Run locally

1. Install dependencies:
   `npm install`
2. Set `GEMINI_API_KEY` in `.env.local`.
3. Start dev server:
   `npm run dev`

## Build

- Standard build: `npm run build`
- GitHub Pages build: `npm run build:pages`

## Deploy to GitHub Pages

1. Push this project to the `main` branch of the `anime-space` repository.
2. In GitHub repo settings:
   - Open `Settings > Pages`
   - Set `Source` to `GitHub Actions`
3. Push to `main` to trigger `.github/workflows/deploy-pages.yml`.

The app is built with `base: /anime-space/`, which is required for project-site Pages URLs.
