import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { homeTween } from '../lib/motion'
import { routes } from '../lib/routes'

type HeroProps = {
  eyebrow?: string
  titleLines?: string[]
  body?: string
  primary?: string
  primaryTo?: string
  secondary?: string
  secondaryTo?: string
  image?: string
}

export function Hero({
  eyebrow,
  titleLines,
  body,
  primary,
  primaryTo = routes.contact,
  secondary,
  secondaryTo = routes.approach,
  image = '/media/expertise-hero.jpg',
}: HeroProps = {}) {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  const lines = titleLines ?? t.hero.titleLines

  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={homeTween(0.05, 0.65)}
          >
            {eyebrow ?? t.hero.eyebrow}
          </motion.p>

          <h1 className="hero__title">
            {lines.map((line, i) => (
              <motion.span
                key={line}
                className={`hero__line${i === 1 ? ' is-accent' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={homeTween(0.15 + i * 0.1, 0.75)}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero__body"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={homeTween(0.48, 0.65)}
          >
            {body ?? t.hero.body}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={homeTween(0.58, 0.6)}
          >
            <Link to={primaryTo} className="btn-ryse solid !text-ink">
              {primary ?? t.hero.primary}
            </Link>
            <Link to={secondaryTo} className="hero__link">
              {secondary ?? t.hero.secondary}
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__media"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={homeTween(0.22, 0.85)}
        >
          <div className="hero__frame">
            <img src={image} alt="" className="hero__img" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
