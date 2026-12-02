import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import SectionHeading from './components/SectionHeading'
import { ArrowRight, ArrowUpRight } from './components/Icon'
import { portfolio } from './data/portfolio'

function Hero() {
  return (
    <section id="home" className="hero-section page-shell">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> {portfolio.role}</p>
        <h1>{portfolio.hero.lineOne}<br /><em>{portfolio.hero.lineTwo}</em></h1>
        <p className="hero-description">{portfolio.hero.description}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">Explore selected work <ArrowRight className="button-icon" /></a>
          <a className="text-link" href={`mailto:${portfolio.email}`}>Get in touch <ArrowUpRight className="link-icon" /></a>
        </div>
        <div className="hero-footnote"><span>BASED IN {portfolio.location.toUpperCase()}</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>

      <div className="hero-visual" aria-label="Typographic introduction artwork">
        <div className="visual-topline"><span>PERSONAL PORTFOLIO</span><span>2026 — PRESENT</span></div>
        <div className="visual-monogram">{portfolio.initials}</div>
        <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
        <div className="visual-caption"><span>CURIOUS BY NATURE.</span><span>BUILT WITH INTENTION.</span></div>
        <span className="visual-side-label">DESIGN / DEVELOPMENT / EXPERIMENTS</span>
      </div>
    </section>
  )
}

function DisciplineStrip() {
  const items = ['JavaScript', 'React', 'Python', 'Data analysis', 'Machine learning', 'Computer vision']
  return (
    <div className="discipline-strip">
      <div className="page-shell discipline-inner">
        <span className="discipline-label">AREAS OF INTEREST</span>
        <div className="discipline-items">{items.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </div>
  )
}

function Work() {
  return (
    <section id="work" className="work-section page-shell section-space">
      <SectionHeading number="01" eyebrow="A FEW THINGS I’VE MADE" title={<>Selected <em>work.</em></>} note="A mix of frontend builds and technical experiments. Each project is a chance to learn by making." />
      <div className="projects-grid">
        {portfolio.projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
      <p className="projects-footnote"><span>NOTE</span> Projects and descriptions are editable in <code>src/data/portfolio.js</code>. Replace sample repository links with your real URLs.</p>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about-section section-space">
      <div className="page-shell">
        <SectionHeading number="02" eyebrow="A LITTLE ABOUT ME" title={<>The person behind<br /><em>the projects.</em></>} />
        <div className="about-grid">
          <div className="about-copy">
            {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link about-link" href={`mailto:${portfolio.email}`}>A little more conversation <ArrowUpRight className="link-icon" /></a>
          </div>
          <aside className="about-aside">
            <div className="aside-rule"><span>THE APPROACH</span><span>01—03</span></div>
            <div className="approach-item"><span>01</span><div><h3>Stay curious</h3><p>Keep asking how things work, and why they work that way.</p></div></div>
            <div className="approach-item"><span>02</span><div><h3>Build to understand</h3><p>Turn new concepts into small, working projects.</p></div></div>
            <div className="approach-item"><span>03</span><div><h3>Refine the details</h3><p>Make the result clearer, simpler, and more useful.</p></div></div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Toolkit() {
  return (
    <section id="toolkit" className="toolkit-section page-shell section-space">
      <SectionHeading number="03" eyebrow="TOOLS I WORK WITH" title={<>My current <em>toolkit.</em></>} note="A snapshot of the technologies I’ve been learning and using. I’m always adding to it." />
      <div className="toolkit-grid">
        {portfolio.focus.map((group, index) => (
          <div className="toolkit-group" key={group.label}>
            <span className="toolkit-number">0{index + 1}</span>
            <h3>{group.label}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="toolkit-note"><span className="note-mark">↳</span><p>These are working skills and learning areas, not a claim of expert-level proficiency. Add or remove items as your experience grows.</p></div>
    </section>
  )
}

function Contact() {
  const socials = [
    ...(portfolio.social.github ? [{ label: 'GitHub', href: portfolio.social.github }] : []),
    ...(portfolio.social.linkedin ? [{ label: 'LinkedIn', href: portfolio.social.linkedin }] : []),
    ...(portfolio.social.website ? [{ label: 'Website', href: portfolio.social.website }] : []),
  ]
  return (
    <section id="contact" className="contact-section">
      <div className="page-shell contact-inner">
        <div className="contact-topline"><span>04 / GET IN TOUCH</span><span>{portfolio.availability}</span></div>
        <p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p>
        <h2>Let’s make<br /><em>something useful.</em></h2>
        <a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight className="contact-arrow" /></a>
        <div className="contact-bottom">
          <span>BASED IN {portfolio.location.toUpperCase()}</span>
          <div className="social-links">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight className="social-icon" /></a>)}</div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer page-shell">
      <a className="footer-mark" href="#home">{portfolio.initials}<span>↗</span></a>
      <span>DESIGNED & BUILT WITH CARE</span>
      <a href="#home">BACK TO TOP ↑</a>
      <span>© {new Date().getFullYear()} {portfolio.name.toUpperCase()}</span>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DisciplineStrip />
        <Work />
        <About />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
