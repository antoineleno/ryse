import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { routes } from '../lib/routes'

export function HomeHero() {
  const { t } = useLanguage()
  const h = t.hero

  return (
    <section className="cut" aria-label="RYSE">
      <p className="cut__kicker">{h.eyebrow}</p>

      <h1 className="cut__title">
        {h.titleLines.map((line, i) => (
          <span
            key={line}
            className={`cut__line${i === 1 ? ' is-accent' : ''}`}
          >
            {line}
          </span>
        ))}
      </h1>

      <span className="cut__plate">
        <img
          src="/media/ryse-hero-cut.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
        />
      </span>

      <p className="cut__body">{h.body}</p>

      <div className="cut__actions">
        <Link to={routes.contact} className="cut__cta">
          {h.homePrimary}
        </Link>
        <Link to={routes.approach} className="cut__link">
          {h.homeSecondary}
        </Link>
      </div>
    </section>
  )
}
