import { useRef } from 'react'
import { useAmbient } from '../components/useAmbient'
import SystemMap from '../components/SystemMap'
import portfolioData from '../../data/portfolioData.json'

const { about } = portfolioData

const About = ({ onNavigate }) => {
  const heroRef = useRef(null)
  useAmbient(heroRef)

  return (
  <div className="about-layout">
    <div className="workspace-intro">
    <section className="about-hero" aria-labelledby="about-headline" ref={heroRef}>
      <div className="hero-ambient" aria-hidden="true"><span className="hero-glow ambient-anim" /><span className="hero-grid ambient-anim" /></div>
      <p className="about-eyebrow"><span className="hero-rule" aria-hidden="true" /> APPLIED AI / SOFTWARE ENGINEERING</p>
      <h2 id="about-headline">{about.headline}<br /><span className="ambient-anim">{about.highlight}</span></h2>
      <p className="about-intro">{about.intro}</p>
      <div className="hero-actions">
        <button className="portfolio-action portfolio-action-primary" onClick={() => onNavigate('portfolio')}>View my work <span aria-hidden="true">↗</span></button>
        {portfolioData.cv && <a className="portfolio-action" href={portfolioData.cv} download>Download CV <span aria-hidden="true">↓</span></a>}
        <button className="portfolio-action portfolio-action-text" onClick={() => onNavigate('contact')}>Contact me <span aria-hidden="true">→</span></button>
      </div>
      <div className="about-location"><ion-icon name="location-outline" aria-hidden="true" />Exeter, UK</div>
    </section>
    <SystemMap onNavigate={onNavigate} />
    </div>

    <section className="about-journey" aria-label="My background">
      {about.journey.map(({ value, label, detail }) => (
        <div className="about-milestone" key={label}>
          <strong>{value}</strong>
          <h3>{label}</h3>
          <p>{detail}</p>
        </div>
      ))}
    </section>

    <section className="about-proof" aria-labelledby="about-proof-title">
      <div className="about-section-heading">
        <div><p className="about-eyebrow">01 / Measurable outcomes</p><h3 id="about-proof-title">Work with visible impact.</h3></div>
      </div>
      <ul className="about-proof-grid">
        {about.proofPoints.map(({ value, label, detail, tab, anchor }) => (
          <li key={label}>
            <button className="about-proof-link" onClick={() => onNavigate(tab, anchor)}>
              <span className="about-proof-value">{value}</span>
              <span className="about-proof-label">{label}</span>
              <span className="about-proof-detail">{detail}</span>
              <span className="about-proof-arrow" aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>
    </section>

    <section className="about-principles" aria-labelledby="about-principles-title">
      <div className="about-section-heading"><div><p className="about-eyebrow">02 / Engineering principles</p><h3 id="about-principles-title">Thoughtful systems, end to end.</h3></div></div>
      <ul className="about-principles-grid">
        {about.principles.map(({ title, project, text, anchor }) => (
          <li key={title}>
            <button className="about-principle-link" onClick={() => onNavigate('portfolio', anchor)}>
              <span className="about-principle-project">{project} <span aria-hidden="true">↗</span></span>
              <h4>{title}</h4><p>{text}</p>
            </button>
          </li>
        ))}
      </ul>
    </section>
    <aside className="about-personal-note" aria-label={about.personalNote.title}>
      <span className="about-personal-mark" aria-hidden="true">✳</span>
      <div><p className="about-eyebrow">A little beyond the work</p><h3>{about.personalNote.title}</h3><p>{about.personalNote.text}</p></div>
    </aside>
  </div>
  )
}

export default About
