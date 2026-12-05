import { useLang } from '../context/LanguageContext.jsx'

const MPSC_STUDENT_IMG = 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1100&q=85'
const IAS_IMG = 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=85'

export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="badge">{t('hero_badge')}</span>
          <h1>{t('hero_title')}</h1>
          <p className="lead">{t('hero_sub')}</p>
          <div className="btns">
            <a href="#exams" className="btn btn-accent">{t('hero_cta1')}</a>
            <a href="#mocktest" className="btn btn-ghost">{t('hero_cta2')}</a>
          </div>
          <blockquote className="quote">{t('quote')}</blockquote>
        </div>
        <div className="hero-photo-stack">
          <img
            className="hero-img"
            src={MPSC_STUDENT_IMG}
            alt={t('hero_badge_ias')}
            loading="eager"
          />
          <div className="hero-ias-badge">
            <img src={IAS_IMG} alt={t('hero_badge_sub')} />
            <div>
              <strong>{t('hero_badge_ias')}</strong>
              <span>{t('hero_badge_sub')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
