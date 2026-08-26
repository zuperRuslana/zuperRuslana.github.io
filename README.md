# Ruslana Sigalova | Software Engineer

Live site: https://zuperRuslana.github.io/

A project-first portfolio for Ruslana Sigalova, a software engineer building full-stack AI products and automation systems.

## Technology

- React 19
- TypeScript
- Vite
- CSS
- Vitest and Testing Library
- GitHub Actions and GitHub Pages

## Local development

```bash
npm install
npm run dev
```

Run the checks and create a production build:

```bash
npm test
npm run build
```

## Project structure

```text
src/
  components/   # Page sections and reusable UI
  data/         # Typed portfolio content
  test/         # Test setup
  App.tsx       # Page composition
  main.tsx      # Application entry point
.github/
  workflows/    # GitHub Pages deployment workflow
```

## Deployment

Pushing to `main` runs the GitHub Actions workflow. It installs locked dependencies, runs the test suite, builds the Vite application into `dist/`, and deploys that generated artifact to GitHub Pages. The workflow can also be started manually from the Actions tab.

## Private case studies

Agentique and Telegram AI Agent are private case studies. Their source links are intentionally omitted from the portfolio.
