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

  it('uses the streamlined section headings and Agentic systems positioning', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'TECHNICAL STACK' })).toBeInTheDocument()
    expect(screen.getByText("I'm open to software-engineering opportunities where I can contribute across building intelligent workflows and Agentic systems.")).toBeInTheDocument()
    expect(screen.queryByText('Selected engineering')).not.toBeInTheDocument()
    expect(screen.queryByText('Technical toolkit')).not.toBeInTheDocument()
    expect(screen.queryByText("Let's build something useful")).not.toBeInTheDocument()
  })

  it('provides skip navigation and semantic page landmarks', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('makes the skip-navigation target programmatically focusable without adding it to tab order', () => {
    render(<App />)
    const main = screen.getByRole('main')

    main.focus()

    expect(main).toHaveFocus()
    expect(main).toHaveAttribute('tabindex', '-1')
  })
})
