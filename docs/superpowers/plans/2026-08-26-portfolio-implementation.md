# Ruslana Sigalova Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a responsive, accessible React portfolio that presents Ruslana Sigalova to software-engineering employers through verified full-stack and AI automation work.

**Architecture:** A static React 19 + TypeScript + Vite application renders typed local portfolio data through small section components. Vitest and Testing Library verify content contracts, navigation, project visibility, external links, and the deliberate absence of an unfinished résumé link. GitHub Actions builds and deploys `dist/` to GitHub Pages.

**Tech Stack:** React 19, TypeScript, Vite, CSS, Vitest, Testing Library, jsdom, GitHub Actions, GitHub Pages

**Spec:** `docs/superpowers/specs/2026-08-26-portfolio-design.md`

## Global Constraints

- Primary title: `Software Engineer | AI Automation & Full-Stack Development`.
- Visual system: warm cream background, cobalt accent, dark navy text, muted slate secondary text, editorial typography, rounded lightly bordered cards, and generous whitespace.
- Lead with projects; do not lead with a portrait or biography.
- Agentique and Telegram AI Agent are private case studies; never render fake source links for them.
- Do not include University of Central Florida or the Valencia Associate in Arts.
- Do not render a résumé link until a real résumé file exists.
- The first release has no backend, contact form, analytics, CMS, authentication, blog, custom domain, or localization.
- Respect `prefers-reduced-motion`; meet WCAG AA contrast; use semantic landmarks, ordered headings, visible focus, and a skip link.
- Deploy to `https://zuperRuslana.github.io` from `main` with no runtime secrets.

---

## File Structure

```text
.
├── .github/workflows/deploy.yml       # Build and Pages deployment
├── src/
│   ├── components/
│   │   ├── About.tsx                  # Biography and verified education
│   │   ├── Contact.tsx                # Email, GitHub, and LinkedIn actions
│   │   ├── Experience.tsx             # Engineering-first timeline
│   │   ├── Hero.tsx                   # Positioning and primary actions
│   │   ├── Navigation.tsx             # Anchored responsive navigation
│   │   ├── ProjectCard.tsx            # Public/private project presentation
│   │   ├── Projects.tsx               # Featured project grid
│   │   └── Skills.tsx                 # Capability-grouped skills
│   ├── data/
│   │   └── portfolio.ts               # Typed, verified portfolio content
│   ├── test/
│   │   └── setup.ts                   # Testing Library matchers
│   ├── App.test.tsx                   # Page-level behavior tests
│   ├── App.tsx                        # Page composition
│   ├── main.tsx                       # React bootstrap
│   └── styles.css                     # Complete visual and responsive system
├── index.html                         # Metadata and Vite mount
├── package.json                       # Scripts and dependencies
├── tsconfig.json                      # TypeScript configuration
├── vite.config.ts                     # Vite + Vitest configuration
└── README.md                          # Local development and deployment
```

### Task 1: Scaffold the typed portfolio foundation

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/test/setup.ts`
- Create: `src/data/portfolio.ts`
- Create: `src/data/portfolio.test.ts`

**Interfaces:**
- Produces: `Project`, `SkillGroup`, `ExperienceItem`, and `EducationItem` types.
- Produces: `projects`, `skillGroups`, `experience`, and `education` typed arrays for all later components.

- [ ] **Step 1: Create the package and TypeScript configuration**

Create `package.json`:

```json
{
  "name": "ruslana-sigalova-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "typescript": "latest",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "latest",
    "@testing-library/react": "latest",
    "@testing-library/user-event": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "jsdom": "latest",
    "vitest": "latest"
  }
}
```

Create `tsconfig.json` with `target: ES2022`, `lib: ["ES2022", "DOM", "DOM.Iterable"]`, `jsx: react-jsx`, `module: ESNext`, `moduleResolution: Bundler`, `strict: true`, `noEmit: true`, and `include: ["src", "vite.config.ts"]`.

Create `vite.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
```

- [ ] **Step 2: Write the failing portfolio-data contract tests**

Create `src/data/portfolio.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { education, projects } from './portfolio'

describe('portfolio data', () => {
  it('features the six approved engineering projects in order', () => {
    expect(projects.map((project) => project.name)).toEqual([
      'Agentique',
      'Telegram AI Agent',
      'Chat App',
      'Automation Audit MCP',
      'Content Interviewer MCP',
      'RSS Aggregator',
    ])
  })

  it('never exposes source links for private case studies', () => {
    const privateProjects = projects.filter((project) => project.access === 'private')
    expect(privateProjects).toHaveLength(2)
    expect(privateProjects.every((project) => project.sourceUrl === undefined)).toBe(true)
  })

  it('contains only verified education', () => {
    expect(education.map((item) => item.school)).toEqual([
      'Valencia College',
      'Voronezh State University',
      'Hexlet',
    ])
  })
})
```

- [ ] **Step 3: Run the data tests and verify RED**

Run: `npm install && npm test -- src/data/portfolio.test.ts`

Expected: FAIL because `src/data/portfolio.ts` does not exist.

- [ ] **Step 4: Implement the typed data module**

Create `src/data/portfolio.ts` with these exact interfaces:

```ts
export interface Project {
  name: string
  index: string
  type: string
  access: 'public' | 'private'
  summary: string
  highlights: string[]
  technologies: string[]
  sourceUrl?: string
  demoUrl?: string
}

export interface SkillGroup { title: string; skills: string[] }
export interface ExperienceItem { role: string; company: string; period: string; summary: string }
export interface EducationItem { school: string; credential: string; period: string }
```

After the interfaces, add the complete reviewed content:

```ts
export const projects: Project[] = [
  {
    index: '01', name: 'Agentique', type: 'Full stack + AI', access: 'private',
    summary: 'A white-label AI agent platform built from the interface through backend LLM integration.',
    highlights: ['Layered prompt architecture', 'Dynamic knowledge retrieval', 'Full-stack product delivery'],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'LLM APIs'],
  },
  {
    index: '02', name: 'Telegram AI Agent', type: 'AI automation', access: 'private',
    summary: 'An anonymized client assistant that answers routine questions, retrieves company knowledge, triages messages, and escalates important requests.',
    highlights: ['n8n workflow orchestration', 'DeepSeek and local Ollama models', 'Automated triage with human escalation'],
    technologies: ['n8n', 'Telegram', 'DeepSeek', 'Ollama', 'AI Agents'],
  },
  {
    index: '03', name: 'Chat App', type: 'Frontend application', access: 'public',
    summary: 'A real-time Slack-style workspace with authentication, channels, messaging, localization, and production error monitoring.',
    highlights: ['Real-time Socket.IO updates', 'Protected routes and channel management', 'English and Russian localization'],
    technologies: ['React 19', 'Redux Toolkit', 'RTK Query', 'Socket.IO', 'i18next'],
    sourceUrl: 'https://github.com/zuperRuslana/chat',
    demoUrl: 'https://frontend-project-12-zx5x.onrender.com/',
  },
  {
    index: '04', name: 'Automation Audit MCP', type: 'Python + MCP', access: 'public',
    summary: 'A tested MCP server that estimates labor cost, scores automation potential, captures discovery answers, and stores validated audits.',
    highlights: ['Structured automation scoring', 'SQLite persistence and validation', 'Automated regression tests'],
    technologies: ['Python', 'MCP', 'SQLite', 'pytest'],
    sourceUrl: 'https://github.com/zuperRuslana/automation-audit-mcp',
  },
  {
    index: '05', name: 'Content Interviewer MCP', type: 'Python + search', access: 'public',
    summary: 'A local MCP server that researches topics, interviews users for original insights, and produces short-form content scripts.',
    highlights: ['Private local persistence', 'SQLite full-text search', 'Validated tool inputs'],
    technologies: ['Python', 'MCP', 'Pydantic', 'SQLite FTS5', 'Ruff'],
    sourceUrl: 'https://github.com/zuperRuslana/content-interviewer-mcp',
  },
  {
    index: '06', name: 'RSS Aggregator', type: 'JavaScript application', access: 'public',
    summary: 'A multilingual RSS reader with feed parsing, periodic updates, validation, and resilient network-error handling.',
    highlights: ['Feed parsing and scheduled refresh', 'Duplicate and URL validation', 'Post previews and read state'],
    technologies: ['JavaScript', 'Vite', 'Axios', 'Yup', 'i18next'],
    sourceUrl: 'https://github.com/zuperRuslana/rss-agregator',
    demoUrl: 'https://frontend-project-11-deploy.vercel.app/',
  },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend', skills: ['React', 'Redux Toolkit', 'RTK Query', 'React Router', 'Vite', 'Bootstrap'] },
  { title: 'Backend and data', skills: ['Node.js', 'PostgreSQL', 'SQLite', 'REST integrations', 'Socket.IO'] },
  { title: 'AI and automation', skills: ['MCP', 'n8n', 'LangGraph', 'LLM APIs', 'DeepSeek', 'Ollama', 'Prompt architecture', 'Knowledge retrieval'] },
  { title: 'Engineering', skills: ['Git', 'GitHub Actions', 'pytest', 'Ruff', 'Validation', 'Localization', 'Error monitoring'] },
]

export const experience: ExperienceItem[] = [
  { role: 'Co-Founder', company: 'Create a Workflow', period: 'Jul 2026 — Present', summary: 'Build AI automation systems for businesses, including custom agents, document processing, lead response, and client communication workflows.' },
  { role: 'Artificial Intelligence Engineer', company: 'Freelance', period: 'Jan 2024 — Present', summary: 'Build LLM-enabled products and full-stack AI experiences, including the Agentique white-label agent platform.' },
  { role: 'Additional Experience', company: 'TRI7 Solutions · YallaMarket · DocsInbox', period: '2021 — 2023', summary: 'Worked across customer service, data operations, and project management before moving into software engineering.' },
]

export const education: EducationItem[] = [
  { school: 'Valencia College', credential: 'Associate in Science, Computer Programming and Analysis', period: '2022 — 2024' },
  { school: 'Voronezh State University', credential: "Bachelor's degree, Linguistics", period: '2017 — 2021' },
  { school: 'Hexlet', credential: 'Frontend Developer / JavaScript Web Development', period: 'Nov 2024 — Dec 2025' },
]
```

Do not add UCF, Valencia AA, metrics, client names, or unreviewed technology
claims.

- [ ] **Step 5: Add the Vite bootstrap files**

Create `index.html` with a `#root` mount, title `Ruslana Sigalova | Software Engineer`, descriptive meta description, canonical URL `https://zuperRuslana.github.io/`, Open Graph title/description/type/url, theme color `#f7f3ea`, and `<script type="module" src="/src/main.tsx"></script>`.

Create `src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)
```

- [ ] **Step 6: Run the data tests and verify GREEN**

Run: `npm test -- src/data/portfolio.test.ts`

Expected: PASS, 3 tests.

- [ ] **Step 7: Commit the typed foundation**

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts index.html src/main.tsx src/test/setup.ts src/data
git commit -m "build: scaffold typed portfolio foundation"
```

### Task 2: Build navigation, hero, and project-first engineering proof

**Files:**
- Create: `src/App.test.tsx`
- Create: `src/App.tsx`
- Create: `src/components/Navigation.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/ProjectCard.tsx`
- Create: `src/components/Projects.tsx`

**Interfaces:**
- Consumes: `Project` and `projects` from `src/data/portfolio.ts`.
- Produces: `Navigation`, `Hero`, `ProjectCard`, `Projects`, and initial `App` components.
- `ProjectCard` signature: `({ project }: { project: Project }) => JSX.Element`.

- [ ] **Step 1: Write failing page-level tests**

Create `src/App.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('portfolio page', () => {
  it('leads with software engineering positioning and project navigation', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /Ruslana Sigalova/i })).toBeInTheDocument()
    expect(screen.getByText('Software Engineer | AI Automation & Full-Stack Development')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View projects/i })).toHaveAttribute('href', '#projects')
  })

  it('renders all six featured projects', () => {
    render(<App />)
    for (const name of ['Agentique', 'Telegram AI Agent', 'Chat App', 'Automation Audit MCP', 'Content Interviewer MCP', 'RSS Aggregator']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
  })

  it('labels private case studies and omits source links for them', () => {
    render(<App />)
    expect(screen.getAllByText('Private case study')).toHaveLength(2)
    expect(screen.queryByRole('link', { name: /Agentique source/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Telegram AI Agent source/i })).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run the page tests and verify RED**

Run: `npm test -- src/App.test.tsx`

Expected: FAIL because `src/App.tsx` does not exist.

- [ ] **Step 3: Implement navigation and hero**

`Navigation.tsx` renders a semantic `<header>` and `<nav aria-label="Primary navigation">` with anchored links to `#projects`, `#skills`, `#experience`, `#about`, and `#contact`.

`Hero.tsx` renders:

```tsx
<section className="hero" aria-labelledby="hero-title">
  <p className="eyebrow">Software Engineer · Orlando, Florida</p>
  <h1 id="hero-title">Ruslana Sigalova</h1>
  <p className="hero-role">Software Engineer | AI Automation &amp; Full-Stack Development</p>
  <p className="hero-copy">I build thoughtful software across full-stack products, AI agents, and automation systems—from interface design to backend integrations and tested delivery.</p>
  <div className="hero-actions">
    <a className="button button-primary" href="#projects">View projects</a>
    <a className="button button-secondary" href="https://github.com/zuperRuslana">GitHub <span aria-hidden="true">↗</span></a>
    <a className="text-link" href="https://www.linkedin.com/in/ruslana-sigalova-141275218/">LinkedIn <span aria-hidden="true">↗</span></a>
  </div>
</section>
```

- [ ] **Step 4: Implement project cards and project section**

Create `ProjectCard.tsx`:

```tsx
import type { Project } from '../data/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <div className="project-meta">
      <span>{project.index} · {project.type}</span>
      <span className={`status status-${project.access}`}>
        {project.access === 'private' ? 'Private case study' : 'Public project'}
      </span>
    </div>
    <h3>{project.name}</h3>
    <p>{project.summary}</p>
    <ul className="project-highlights">
      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
    <ul className="technology-list" aria-label={`${project.name} technologies`}>
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
    {(project.sourceUrl || project.demoUrl) && <div className="project-links">
      {project.sourceUrl && <a href={project.sourceUrl} aria-label={`${project.name} source on GitHub`}>Source <span aria-hidden="true">↗</span></a>}
      {project.demoUrl && <a href={project.demoUrl} aria-label={`${project.name} live demo`}>Live demo <span aria-hidden="true">↗</span></a>}
    </div>}
  </article>
}
```

Create `Projects.tsx`:

```tsx
import { projects } from '../data/portfolio'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return <section id="projects" className="section" aria-labelledby="projects-title">
    <p className="section-kicker">Selected engineering</p>
    <h2 id="projects-title">Products, agents, and systems built end to end.</h2>
    <div className="project-grid">
      {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  </section>
}
```

- [ ] **Step 5: Compose the initial App**

Create `src/App.tsx`:

```tsx
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { Projects } from './components/Projects'

export function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main"><Hero /><Projects /></main>
  </>
}
```

- [ ] **Step 6: Run tests and verify GREEN**

Run: `npm test -- src/App.test.tsx`

Expected: PASS, 3 tests.

- [ ] **Step 7: Commit the project-first page**

```bash
git add src/App.tsx src/App.test.tsx src/components
git commit -m "feat: add project-first portfolio content"
```

### Task 3: Add skills, experience, education, and contact

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/App.tsx`
- Create: `src/components/Skills.tsx`
- Create: `src/components/Experience.tsx`
- Create: `src/components/About.tsx`
- Create: `src/components/Contact.tsx`

**Interfaces:**
- Consumes: `skillGroups`, `experience`, and `education` from `src/data/portfolio.ts`.
- Produces: anchored sections `#skills`, `#experience`, `#about`, and `#contact`.

- [ ] **Step 1: Add failing tests for the supporting sections**

Append to `src/App.test.tsx`:

```tsx
it('shows verified experience and education without the rejected degree', () => {
  render(<App />)
  expect(screen.getByText('Create a Workflow')).toBeInTheDocument()
  expect(screen.getByText('Valencia College')).toBeInTheDocument()
  expect(screen.getByText('Voronezh State University')).toBeInTheDocument()
  expect(screen.getByText('Hexlet')).toBeInTheDocument()
  expect(screen.queryByText(/University of Central Florida/i)).not.toBeInTheDocument()
})

it('offers direct employer contact without an unfinished resume link', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: /email Ruslana/i })).toHaveAttribute('href', 'mailto:lanasigalova@gmail.com')
  expect(screen.queryByRole('link', { name: /résumé|resume/i })).not.toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- src/App.test.tsx`

Expected: FAIL because the supporting sections do not exist.

- [ ] **Step 3: Implement the four supporting components**

Create `Skills.tsx`:

```tsx
import { skillGroups } from '../data/portfolio'

export function Skills() {
  return <section id="skills" className="section" aria-labelledby="skills-title">
    <p className="section-kicker">Technical toolkit</p>
    <h2 id="skills-title">Across the product stack.</h2>
    <div className="skill-grid">{skillGroups.map((group) => <article key={group.title}>
      <h3>{group.title}</h3>
      <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
    </article>)}</div>
  </section>
}
```

Create `Experience.tsx`:

```tsx
import { experience } from '../data/portfolio'

export function Experience() {
  return <section id="experience" className="section" aria-labelledby="experience-title">
    <p className="section-kicker">Experience</p>
    <h2 id="experience-title">Building toward useful, production-minded software.</h2>
    <div className="timeline">{experience.map((item) => <article key={`${item.company}-${item.role}`}>
      <p className="timeline-period">{item.period}</p>
      <div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p>{item.summary}</p></div>
    </article>)}</div>
  </section>
}
```

Create `About.tsx`:

```tsx
import { education } from '../data/portfolio'

export function About() {
  return <section id="about" className="section about" aria-labelledby="about-title">
    <div><p className="section-kicker">About</p><h2 id="about-title">Engineering with a language-aware perspective.</h2>
      <p>I moved from linguistics into software engineering, bringing a lasting interest in how people communicate with the systems they use.</p>
      <p>Today I work across frontend craft, backend integrations, and AI automation to build products that are understandable, useful, and grounded in real workflows.</p>
    </div>
    <div className="education"><h3>Education</h3>{education.map((item) => <article key={item.school}>
      <p className="timeline-period">{item.period}</p><h4>{item.school}</h4><p>{item.credential}</p>
    </article>)}</div>
  </section>
}
```

Create `Contact.tsx`:

```tsx
export function Contact() {
  return <section id="contact" className="section contact" aria-labelledby="contact-title">
    <p className="section-kicker">Let's build something useful</p>
    <h2 id="contact-title">Looking for a software engineer with full-stack and AI automation experience?</h2>
    <p>I'm open to software-engineering opportunities where I can contribute across product interfaces, integrations, and intelligent workflows.</p>
    <div className="contact-links">
      <a className="button button-primary" href="mailto:lanasigalova@gmail.com" aria-label="Email Ruslana">Email me</a>
      <a href="https://github.com/zuperRuslana">GitHub <span aria-hidden="true">↗</span></a>
      <a href="https://www.linkedin.com/in/ruslana-sigalova-141275218/">LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
  </section>
}
```

Do not render a form, phone number, or résumé link.

- [ ] **Step 4: Compose the complete page**

Import the four components into `App.tsx` and render them after `<Projects />` in
the same order as the specification. Add a footer containing `© 2026 Ruslana
Sigalova` and the title `Software Engineer`.

- [ ] **Step 5: Run all tests and verify GREEN**

Run: `npm test`

Expected: PASS, all data and page tests.

- [ ] **Step 6: Commit the complete content**

```bash
git add src/App.tsx src/App.test.tsx src/components
git commit -m "feat: add experience skills and contact sections"
```

### Task 4: Implement the Warm Editorial responsive design

**Files:**
- Create: `src/styles.css`
- Modify: `src/App.test.tsx`

**Interfaces:**
- Consumes all stable semantic class names from Tasks 2–3.
- Produces the approved visual tokens, responsive layout, focus styles, and reduced-motion fallback.

- [ ] **Step 1: Add a failing accessibility contract test**

Append to `src/App.test.tsx`:

```tsx
it('provides skip navigation and semantic page landmarks', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
  expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
})
```

- [ ] **Step 2: Run the focused test and verify its current status**

Run: `npm test -- src/App.test.tsx -t "skip navigation"`

Expected: PASS if Task 2 preserved the contract. Temporarily remove the
`aria-label` from `Navigation.tsx`, run again to verify the test fails, then
restore it before continuing. This mutation proves the characterization test
catches the accessibility regression.

- [ ] **Step 3: Define the complete token system and base styles**

In `styles.css`, define at minimum:

```css
:root {
  --paper: #f7f3ea;
  --surface: #fffdf8;
  --ink: #172033;
  --muted: #596174;
  --accent: #3157c8;
  --accent-dark: #24449f;
  --line: #ddd4c2;
  --radius: 18px;
  --shadow: 0 18px 50px rgb(23 32 51 / 8%);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--ink);
  background: var(--paper);
  font-synthesis: none;
}
```

Add box sizing, body margin, smooth but readable line height, `max-width: 1160px`
section containers, fluid hero typography, cobalt buttons, visible
`:focus-visible` outlines, and an offscreen skip link that becomes visible on
focus.

- [ ] **Step 4: Style the project-first desktop layout**

Implement a two-column `.project-grid`, editorial project numbering, status
labels, technology chips, restrained card hover lift, sticky translucent
navigation, timeline treatment, skill groups, contact callout, and balanced
section spacing. Do not use images or icon libraries in version one.

- [ ] **Step 5: Add responsive and reduced-motion behavior**

At `max-width: 760px`, collapse the project grid and skill grid to one column,
allow navigation links to wrap or reduce to essential anchors, stack hero
actions, and reduce section padding. At `max-width: 420px`, keep horizontal page
padding at least `18px` and ensure no fixed-width element exceeds the viewport.

Add:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 6: Verify tests and production build**

Run: `npm test && npm run build`

Expected: all tests PASS; TypeScript and Vite build exit 0 and create `dist/`.

- [ ] **Step 7: Visually verify desktop and mobile**

Run: `npm run dev -- --host 127.0.0.1`

Inspect at approximately 1440px, 768px, and 390px widths. Verify no horizontal
overflow, readable heading wraps, keyboard focus visibility, card spacing,
external links, and reduced-motion behavior. Fix CSS defects and rerun
`npm test && npm run build` after each change.

- [ ] **Step 8: Commit the visual system**

```bash
git add src/styles.css src/App.test.tsx
git commit -m "style: add warm editorial responsive design"
```

### Task 5: Add deployment, documentation, and production verification

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`
- Modify: `index.html`

**Interfaces:**
- Consumes: `npm test` and `npm run build` from `package.json`.
- Produces: GitHub Pages deployment from the generated `dist/` artifact.

- [ ] **Step 1: Create the GitHub Pages workflow**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Add repository documentation**

Create `README.md` with the project title, live URL, positioning statement,
technology list, `npm install`, `npm run dev`, `npm test`, and `npm run build`
commands, project structure, deployment explanation, and a note that private
case studies intentionally have no source links.

- [ ] **Step 3: Complete metadata and favicon**

Review `index.html` and confirm title, description, canonical URL, Open Graph
fields, viewport, and theme color match the deployed site. Add a small inline
SVG favicon using the initials `RS` and cobalt/cream colors; do not add a binary
asset solely for the favicon.

- [ ] **Step 4: Run the full local verification gate**

Run:

```bash
npm test
npm run build
git diff --check
git status --short
```

Expected: all tests PASS; build exits 0; no whitespace errors; only intended
files are staged or modified.

- [ ] **Step 5: Commit deployment and documentation**

```bash
git add .github/workflows/deploy.yml README.md index.html
git commit -m "ci: deploy portfolio to GitHub Pages"
```

- [ ] **Step 6: Push and enable GitHub Pages**

Run: `git push -u origin main`.

In repository **Settings → Pages**, set Source to **GitHub Actions** if the
workflow has not enabled it automatically. This browser settings change requires
the user's action-time confirmation before applying it.

- [ ] **Step 7: Verify the remote deployment**

Wait for the `Deploy portfolio to GitHub Pages` workflow to succeed. Open
`https://zuperRuslana.github.io` and verify:

- the page title and hero render;
- all six projects appear;
- GitHub, LinkedIn, email, source, and demo links have the expected destinations;
- Agentique and Telegram AI Agent have no source links;
- mobile layout at approximately 390px has no horizontal overflow;
- no unfinished résumé link appears;
- browser console has no errors.

- [ ] **Step 8: Record the deployment result**

Add the verified live URL to the GitHub repository description and to the
portfolio repository's `homepage` metadata if a future package-publishing step
introduces that field. Do not add analytics, tracking, or additional deployment
services.
