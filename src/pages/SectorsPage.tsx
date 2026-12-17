import { Link } from 'react-router-dom'
import {
  IconEnergy,
  IconExtractive,
  IconSecurity,
} from '../components/BrandIcons'
import {
  HomeItem,
  HomeReveal,
  HomeStagger,
} from '../components/home/HomeReveal'
import { useLanguage } from '../context/LanguageContext'
import { routes } from '../lib/routes'

const sectorIcons = [IconExtractive, IconEnergy, IconSecurity] as const

export function SectorsPage() {
  const { t } = useLanguage()
  const s = t.sectors
  const [extractive, energy, security] = s.items

  const cardBodies = t.home.pillars
    .filter((p) =>
      ['extractive', 'energy', 'security', 'extractives', 'énergie', 'sécurité'].some((k) =>
        p.title.toLowerCase().includes(k),
      ),
    )
    .slice(0, 3)
    .map((p) => p.body)

  // Short labels on cards (mock style); full titles live in numbered sections
  const cardLabels = s.items.map((item) => item.title.split(/[\s&/]+/)[0])

  const cards = s.items.map((item, i) => {
    const title = item.title.toLowerCase()
    const id = title.includes('energ') || title.includes('énerg')
      ? 'energy'
      : title.includes('secur') || title.includes('sécur')
        ? 'security'
        : 'extractive'
    return {
      id,
      label: cardLabels[i],
      body: cardBodies[i] ?? item.body,
      Icon: sectorIcons[i] ?? IconExtractive,
    }
  })

  const problemTitle = (() => {
    const parts = s.eyebrow.split(' ')
    if (parts.length < 2) return s.eyebrow
    const head = parts.slice(0, -2).join(' ')
    const tail = parts.slice(-2).join(' ')
    return (
      <>
        {head ? `${head} ` : null}
        <em>{tail}</em>
      </>
    )
  })()

  return (
    <div className="sector-demo">
      <section className="sd-hero">
        <HomeStagger className="sd-hero__copy">
          <HomeItem
            index={0}
            as="p"
            className="sd-hero__eyebrow"
            tone="soft"
            baseDelay={0.04}
            stagger={0.1}
          >
            {t.nav.find((item) => item.id === 'sectors')?.label ?? 'Sectors'}
          </HomeItem>
          <HomeItem
            index={1}
            as="h1"
            className="sd-hero__title"
            baseDelay={0.04}
            stagger={0.1}
          >
            {s.title}
          </HomeItem>
          <HomeItem
            index={2}
            as="p"
            className="sd-hero__body"
            tone="soft"
            baseDelay={0.04}
            stagger={0.1}
          >
            {s.subtitle}
          </HomeItem>
        </HomeStagger>
        <HomeReveal className="sd-hero__media" delay={0.18} tone="soft">
          <img
            className="sd-hero__bg"
            src="/media/sector-demo-hero.jpg?v=af1"
            alt=""
            aria-hidden="true"
          />
        </HomeReveal>
      </section>

      <section className="sd-cards-wrap">
        <div className="wrap sd-cards">
          {cards.map(({ id, label, body, Icon }, i) => (
            <HomeItem
              key={label}
              as="article"
              className="sd-card"
              index={i}
              baseDelay={0.32}
              stagger={0.12}
            >
              <Link
                className="sd-card__link"
                to={id === 'energy' ? `${routes.projects}#project-energy` : routes.projects}
              >
                <Icon className="sd-card__icon" />
                <h2 className="sd-card__title">{label}</h2>
                <p className="sd-card__body">{body}</p>
              </Link>
            </HomeItem>
          ))}
        </div>
      </section>

      <section className="sd-enablers">
        <div className="wrap">
          <HomeStagger className="sd-enablers__head">
            <HomeItem
              index={0}
              as="p"
              className="sd-enablers__label"
              tone="soft"
              baseDelay={0.04}
              stagger={0.1}
            >
              {s.enablersLabel}
            </HomeItem>
            <HomeItem
              index={1}
              as="h2"
              className="sd-enablers__title"
              baseDelay={0.04}
              stagger={0.1}
            >
              {s.enablersTitle}
            </HomeItem>
          </HomeStagger>
          <div className="sd-enablers__grid">
            <HomeItem
              as="article"
              className="sd-enablers__item"
              index={0}
              baseDelay={0.12}
              stagger={0.12}
            >
              <p className="sd-enablers__num" aria-hidden="true">
                01
              </p>
              <h3 className="sd-enablers__item-title">{s.technology.title}</h3>
              <p className="sd-enablers__body">{s.technology.body}</p>
            </HomeItem>
            <HomeItem
              as="article"
              className="sd-enablers__item"
              index={1}
              baseDelay={0.12}
              stagger={0.12}
            >
              <p className="sd-enablers__num" aria-hidden="true">
                02
              </p>
              <h3 className="sd-enablers__item-title">{s.finance.title}</h3>
              <p className="sd-enablers__body">{s.finance.body}</p>
            </HomeItem>
          </div>
        </div>
      </section>

      <section className="sd-problem-intro">
        <div className="wrap">
          <HomeReveal className="sd-problem-box" delay={0.08}>
            <h2 className="sd-problem-box__title">{problemTitle}</h2>
          </HomeReveal>
        </div>
      </section>

      {/* 1 — Energy (image + overlapping panel) */}
      <section className="sd-step sd-step--media" id="project-energy">
        <div className="wrap sd-step__grid">
          <HomeReveal className="sd-step__media" delay={0.04} tone="soft">
            <img src={energy.image} alt="" />
          </HomeReveal>
          <HomeReveal className="sd-step__panel" delay={0.18}>
            <p className="sd-step__num" aria-hidden="true">
              1.
            </p>
            <h3 className="sd-step__title">{energy.title}</h3>
            <hr className="sd-step__rule" />
            <p className="sd-step__body">{energy.body}</p>
          </HomeReveal>
        </div>
      </section>

      {/* 2 — Extractive (centered, no image) */}
      <section className="sd-step sd-step--center" id="project-extractive">
        <HomeStagger className="wrap sd-step__center">
          <HomeItem
            index={0}
            as="p"
            className="sd-step__digit"
            aria-hidden="true"
            baseDelay={0.05}
            stagger={0.1}
          >
            2
          </HomeItem>
          <HomeItem
            index={1}
            className="sd-step__head"
            baseDelay={0.05}
            stagger={0.1}
          >
            <h3 className="sd-step__title">{extractive.title}</h3>
            <div className="sd-step__rule-row" aria-hidden="true">
              <span className="sd-step__dot" />
              <HomeItem
                as="span"
                className="sd-step__rule-line"
                tone="rule"
                index={0}
                baseDelay={0.28}
              />
            </div>
          </HomeItem>
          <HomeItem
            index={2}
            as="p"
            className="sd-step__body"
            tone="soft"
            baseDelay={0.05}
            stagger={0.1}
          >
            {extractive.body}
          </HomeItem>
        </HomeStagger>
      </section>

      {/* 3 — Security (image + overlapping panel) */}
      <section className="sd-step sd-step--media" id="project-security">
        <div className="wrap sd-step__grid">
          <HomeReveal className="sd-step__media" delay={0.04} tone="soft">
            <img src={security.image} alt="" />
          </HomeReveal>
          <HomeReveal className="sd-step__panel" delay={0.18}>
            <p className="sd-step__num" aria-hidden="true">
              3.
            </p>
            <h3 className="sd-step__title">{security.title}</h3>
            <hr className="sd-step__rule" />
            <p className="sd-step__body">{security.body}</p>
          </HomeReveal>
        </div>
      </section>

      <section className="sd-cta">
        <HomeStagger className="wrap sd-cta__inner">
          <HomeItem
            index={0}
            as="p"
            className="sd-cta__label"
            tone="soft"
            baseDelay={0.04}
            stagger={0.09}
          >
            {t.home.closeLabel}
          </HomeItem>
          <HomeItem
            index={1}
            as="h2"
            className="sd-cta__title"
            baseDelay={0.04}
            stagger={0.09}
          >
            {t.home.ctaTitle}
          </HomeItem>
          <HomeItem
            index={2}
            as="p"
            className="sd-cta__body"
            tone="soft"
            baseDelay={0.04}
            stagger={0.09}
          >
            {t.home.ctaBody}
          </HomeItem>
          <HomeItem index={3} baseDelay={0.04} stagger={0.09}>
            <Link to={routes.contact} className="sd-cta__btn">
              {t.hero.primary}
            </Link>
          </HomeItem>
        </HomeStagger>
      </section>
    </div>
  )
}
