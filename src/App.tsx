import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}><Hero /><Projects /><Skills /><Experience /><About /><Contact /></main>
    <footer>© 2026 Ruslana Sigalova <span>Software Engineer</span></footer>
  </>
}
