import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { routes } from '../lib/routes'

type LogoProps = {
  /** Dark surfaces (header/footer) use the on-forest wordmark tone. */
  tone?: 'on-dark' | 'on-light'
}

export function Logo({ tone = 'on-dark' }: LogoProps) {
  const { t } = useLanguage()

  return (
    <Link
      to={routes.home}
      className="site-logo"
      data-tone={tone}
      aria-label={`${t.brand.name}, home`}
    >
      <img
        src="/media/logo-mark.svg"
        alt=""
        className="site-logo__mark"
        width={40}
        height={63}
        decoding="async"
      />
      <span className="site-logo__wordmark">
        <span className="site-logo__name">{t.brand.name}</span>
        <span className="site-logo__tag">{t.brand.tagline}</span>
      </span>
    </Link>
  )
}
