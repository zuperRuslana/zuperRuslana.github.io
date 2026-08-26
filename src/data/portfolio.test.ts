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

  it('describes the Telegram agent LinkedIn marketing sub-agent', () => {
    const telegramAgent = projects.find((project) => project.name === 'Telegram AI Agent')

    expect(telegramAgent?.highlights).toContain('CrewAI LinkedIn marketing sub-agent')
    expect(telegramAgent?.technologies).toContain('CrewAI')
  })

  it('contains only verified education', () => {
    expect(education.map((item) => item.school)).toEqual([
      'Valencia College',
      'Voronezh State University',
      'Hexlet',
    ])
  })
})
