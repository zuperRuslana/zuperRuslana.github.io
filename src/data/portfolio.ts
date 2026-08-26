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
    highlights: ['n8n workflow orchestration', 'CrewAI LinkedIn marketing sub-agent', 'DeepSeek and local Ollama models', 'Automated triage with human escalation'],
    technologies: ['n8n', 'Telegram', 'CrewAI', 'DeepSeek', 'Ollama', 'AI Agents'],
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
