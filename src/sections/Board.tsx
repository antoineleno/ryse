import {
  HomeItem,
  HomeReveal,
  HomeStagger,
} from '../components/home/HomeReveal'
import { useLanguage } from '../context/LanguageContext'

export function Board() {
  const { t } = useLanguage()
  const b = t.board

  return (
    <div className="board-page">
      <section className="bd-hero" aria-label={b.eyebrow}>
        <HomeReveal className="bd-hero__media" delay={0.06} tone="media">
          <img
            className="bd-hero__img"
            src="/media/board-hero.jpg?v=africa2"
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
          />
        </HomeReveal>

        <div className="bd-hero__chamber">
          <HomeStagger className="bd-hero__copy">
            <HomeItem
              index={0}
              as="p"
              className="bd-hero__eyebrow"
              tone="soft"
              baseDelay={0.1}
              stagger={0.08}
              eager
            >
              {b.eyebrow}
            </HomeItem>

            <h1 className="bd-hero__title">
              <HomeItem
                index={1}
                as="span"
                className="bd-hero__line"
                baseDelay={0.12}
                stagger={0.1}
                eager
              >
                {b.titleLines[0]}
              </HomeItem>
              <HomeItem
                index={2}
                as="span"
                className="bd-hero__line is-accent"
                baseDelay={0.12}
                stagger={0.1}
                eager
              >
                {b.titleLines[1]}
              </HomeItem>
            </h1>

            <HomeItem
              index={3}
              as="span"
              className="bd-hero__rule"
              tone="rule"
              baseDelay={0.36}
              eager
              aria-hidden
            />

            <HomeItem
              index={4}
              as="p"
              className="bd-hero__body"
              tone="soft"
              baseDelay={0.22}
              stagger={0.08}
              eager
            >
              {b.subtitle}
            </HomeItem>
          </HomeStagger>

          <span className="bd-hero__corner" aria-hidden="true" />
        </div>

        <div className="bd-hero__fillet" aria-hidden="true" />
        <span className="bd-hero__edge bd-hero__edge--v" aria-hidden="true" />
        <span className="bd-hero__edge bd-hero__edge--h" aria-hidden="true" />
      </section>

      <section className="ab-board" id="team">
        <div className="wrap">
          <HomeStagger className="ab-board__head">
            <HomeItem
              index={0}
              as="p"
              className="ab-eyebrow"
              tone="soft"
              baseDelay={0.05}
              stagger={0.09}
            >
              {b.membersLabel}
            </HomeItem>
            <HomeItem
              index={1}
              as="span"
              className="ab-rule"
              tone="rule"
              baseDelay={0.2}
            />
          </HomeStagger>

          <div className="ab-board__profiles">
            {b.members.map((member, i) => (
              <div key={member.name} className="ab-board__profile">
                <HomeReveal
                  className="ab-board__media"
                  delay={0.08 + i * 0.08}
                  tone="media"
                >
                  <img src={member.image} alt="" />
                </HomeReveal>
                <HomeStagger className="ab-board__copy">
                  <HomeItem
                    index={0}
                    as="p"
                    className="ab-board__tag"
                    tone="soft"
                    baseDelay={0.14 + i * 0.08}
                    stagger={0.07}
                  >
                    {member.role}
                  </HomeItem>
                  <HomeItem
                    index={1}
                    as="h2"
                    className="ab-board__name"
                    baseDelay={0.14 + i * 0.08}
                    stagger={0.07}
                  >
                    {member.name}
                  </HomeItem>
                  <HomeItem
                    index={2}
                    as="p"
                    className="ab-board__bio"
                    tone="soft"
                    baseDelay={0.14 + i * 0.08}
                    stagger={0.07}
                  >
                    {member.bio}
                  </HomeItem>
                  <HomeItem
                    index={3}
                    as="ol"
                    className="ab-board__creds"
                    tone="soft"
                    baseDelay={0.14 + i * 0.08}
                    stagger={0.07}
                  >
                    {member.highlights.map((item, j) => (
                      <li key={item}>
                        <span className="ab-board__cred-idx" aria-hidden="true">
                          {String(j + 1).padStart(2, '0')}
                        </span>
                        <span className="ab-board__cred-text">{item}</span>
                      </li>
                    ))}
                  </HomeItem>
                </HomeStagger>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
