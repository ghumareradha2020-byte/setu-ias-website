import { useLang } from '../context/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer-wrap">
        <div className="footer-brand-pill">
          <img
            src="/images/logo.png"
            alt="SETU IAS"
            className="flogo"
            onError={(e) => {
              if (!e.currentTarget.dataset.fb) {
                e.currentTarget.dataset.fb = '1'
                e.currentTarget.src = '/images/logo.svg'
              } else {
                e.currentTarget.style.display = 'none'
              }
            }}
          />
        </div>
        <div className="footer-links">
          <a href="#top">{t('nav_home')}</a>
          <a href="#exams">{t('nav_exams')}</a>
          <a href="#material">{t('nav_material')}</a>
          <a href="#mocktest">{t('nav_test')}</a>
          <a href="#news">{t('nav_news')}</a>
          <a href="#contact">{t('nav_contact')}</a>
        </div>
        <p className="footer-desc">{t('footer_about')}</p>
        <p className="footer-copy">© 2026 SETU IAS. {t('rights')} • <a href="#top">{t('up')} ↑</a></p>
      </div>
    </footer>
  )
}
