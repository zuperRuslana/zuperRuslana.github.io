# Ruslana Sigalova Portfolio Design

## Purpose

Create a public GitHub Pages portfolio that positions Ruslana Sigalova for
software-engineering roles. The site must demonstrate full-stack breadth while
making AI automation a clear differentiator. It must not position Ruslana only
as a frontend developer or make unsupported education or experience claims.

## Audience and positioning

The primary audience is recruiters, hiring managers, and software engineers
evaluating candidates for junior-to-early-career software, full-stack, and
AI-enabled product roles.

The primary title is:

> Software Engineer | AI Automation & Full-Stack Development

The supporting message should emphasize building useful, reliable software
across interfaces, backend integrations, data storage, AI agents, and business
automation.

## Visual direction

Use the approved **Warm Editorial** direction:

- warm cream page background;
- cobalt blue as the primary accent;
- dark navy text with muted slate secondary text;
- strong sans-serif display typography, with restrained editorial serif
  accents where they improve storytelling;
- rounded, lightly bordered project cards;
- generous whitespace and clear typographic hierarchy;
- subtle, purposeful motion only.

The experience should feel human and polished while remaining credible for a
technical audience. Avoid generic AI gradients, excessive glass effects,
neon-on-black styling, stock engineering imagery, and decorative animations
that compete with the content.

## Information architecture

Build a single-page, project-first portfolio with anchored navigation:

1. Hero
2. Featured Engineering
3. Skills
4. Experience
5. About and Education
6. Contact

Add a résumé-download action after the résumé artifact exists. Until then, the
site must not include a dead or placeholder résumé link.

## Hero

The hero must immediately communicate:

- Ruslana Sigalova's name;
- the approved software-engineering title;
- Orlando, Florida as location;
- a concise statement about full-stack software, AI agents, and automation;
- primary action: view projects;
- secondary actions: GitHub and LinkedIn.

Lead with engineering proof rather than a personal portrait or long biography.

## Featured engineering projects

Use six substantial project cards. Each card includes project type, concise
problem/solution description, technology tags, and available links.

### 1. Agentique

Present as a private case study. Describe it as a white-label AI agent platform
built across React, TypeScript, Node.js, PostgreSQL, LLM APIs, layered prompt
architecture, and dynamic knowledge retrieval. Do not imply that source code is
public. Use an on-page case-study expansion or detail area rather than a fake
GitHub link.

### 2. Telegram AI Agent

Present as an anonymized private client case study. Describe an n8n-orchestrated
Telegram agent that uses DeepSeek and local Ollama models, answers routine
questions, retrieves company knowledge, triages messages, handles low-priority
requests, and escalates important items. Do not identify the client or imply
that source code is public.

### 3. Chat App

Link to the public GitHub repository and live Render demo. Highlight React 19,
Redux Toolkit/RTK Query, Socket.IO, authentication, protected routes, channel
management, localization, validation, profanity filtering, and Rollbar.

### 4. Automation Audit MCP

Link to `https://github.com/zuperRuslana/automation-audit-mcp`. Describe a
tested Python/SQLite MCP server that calculates labor cost, scores automation
potential, captures discovery answers, and stores validated audits.

### 5. Content Interviewer MCP

Link to `https://github.com/zuperRuslana/content-interviewer-mcp`. Describe a
local Python MCP server using Pydantic, SQLite, and FTS5 to research topics,
interview users for original insights, and generate short-form content scripts.

### 6. RSS Aggregator

Link to the public GitHub repository and Vercel demo. Highlight JavaScript,
Vite, feed parsing, periodic updates, validation, duplicate/network error
handling, Bootstrap, and i18next.

## Skills

Group skills by capability rather than present an undifferentiated tag cloud:

- **Languages:** JavaScript, TypeScript, Python, SQL, HTML, CSS
- **Frontend:** React, Redux Toolkit, RTK Query, React Router, Vite, Bootstrap
- **Backend and data:** Node.js, PostgreSQL, SQLite, REST integrations,
  Socket.IO
- **AI and automation:** MCP, n8n, LangGraph, LLM APIs, DeepSeek, Ollama,
  prompt architecture, knowledge retrieval
- **Engineering:** Git, GitHub Actions, pytest, Ruff, validation, localization,
  error monitoring

Only include technologies supported by the reviewed projects or LinkedIn
experience.

## Experience

Use a concise timeline. Prioritize engineering outcomes and avoid unsupported
metrics.

- **Co-Founder, Create a Workflow — July 2026 to present:** AI automation,
  custom agents, workflow systems, document processing, lead response, and
  client communication.
- **Freelance Artificial Intelligence Engineer — January 2024 to present:**
  LLM-enabled products and full-stack Agentique development.
- Earlier roles may appear in a compact "Additional Experience" treatment:
  Customer Service Officer at TRI7 Solutions, Data Encoder at YallaMarket, and
  Project Manager at DocsInbox.

## About and education

The About section should connect Ruslana's linguistics background to language
models and human-centered software without overstating causation or expertise.

Include only verified education:

- Valencia College — Associate in Science, Computer Programming and Analysis,
  2022–2024
- Voronezh State University — Bachelor's degree, Linguistics, 2017–2021
- Hexlet — Frontend Developer / JavaScript Web Development, November 2024 to
  December 2025

Do not include University of Central Florida or the Valencia Associate in Arts.

## Contact

Provide direct links to:

- Email: `lanasigalova@gmail.com`
- GitHub: `https://github.com/zuperRuslana`
- LinkedIn: `https://www.linkedin.com/in/ruslana-sigalova-141275218/`

Do not include a contact form or backend. A mail link is sufficient for the
first release.

## Technical architecture

Use React, TypeScript, and Vite. Keep the site static and deployable to GitHub
Pages without a runtime backend.

Organize content as typed data and render reusable components for navigation,
project cards, skill groups, timeline entries, and contact links. Keep private
case-study content local to the repository; do not fetch private repositories or
require secrets at runtime.

Use GitHub Actions to install dependencies, build the site, and deploy the
generated `dist` directory to GitHub Pages from the `main` branch.

## Responsive behavior

- Desktop uses a wide editorial layout with a two-column project grid.
- Tablet collapses navigation spacing and preserves readable project cards.
- Mobile uses a single-column flow, accessible navigation, comfortably sized
  tap targets, and no horizontal overflow.
- Typography uses fluid sizing with sensible minimum and maximum values.

## Accessibility and interaction

- Use semantic landmarks and heading order.
- Provide a skip link and visible keyboard focus states.
- Meet WCAG AA contrast for text and controls.
- Do not rely on color alone to communicate link or project status.
- Respect `prefers-reduced-motion`.
- Private/public project status must be conveyed in text.
- External links must have descriptive accessible names.

Motion may include subtle reveal or hover transitions, but the content must be
fully available without animation or JavaScript-driven scrolling effects.

## Metadata and discoverability

Include a descriptive page title, meta description, Open Graph metadata,
canonical GitHub Pages URL, favicon, and structured content that renders useful
link previews. Do not add analytics or tracking in the initial release.

## Error and fallback behavior

The site has no application data requests. External destinations may fail, so
links must remain ordinary browser links without loading states or client-side
error overlays. If motion or enhanced interaction is unsupported, all content
must remain readable and navigable.

## Testing and acceptance criteria

The implementation is complete when:

- TypeScript type checking and the production build succeed;
- automated component tests cover navigation, project links/status, and the
  absence of an unfinished résumé link;
- all internal anchors work;
- GitHub and live-demo URLs match the reviewed project documentation;
- keyboard navigation and focus states work;
- the page has no horizontal overflow at common mobile widths;
- reduced-motion behavior is verified;
- the production site deploys successfully to
  `https://zuperRuslana.github.io`;
- the deployed page is visually checked on desktop and mobile.

## Explicit exclusions

The first release does not include a blog, CMS, backend, contact form,
authentication, analytics, custom domain, multiple languages, or public source
links for private projects.
