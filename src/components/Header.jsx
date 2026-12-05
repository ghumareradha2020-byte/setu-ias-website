import { useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

export default function Header({ onEnquire }) {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <div className="wrap nav">
        <a className="brand" href="#top" onClick={close}>
          <img
            src="/images/logo.png"
            alt="SETU IAS"
            onError={(e) => {
              if (!e.currentTarget.dataset.fb) {
                e.currentTarget.dataset.fb = '1'
                e.currentTarget.src = '/images/logo.svg'
              }
            }}
          />
        </a>
        <nav className={'menu' + (open ? ' open' : '')}>
          <a href="#top" onClick={close}>{t('nav_home')}</a>
          <a href="#exams" onClick={close}>{t('nav_exams')}</a>
          <a href="#material" onClick={close}>{t('nav_material')}</a>
          <a href="#mocktest" onClick={close}>{t('nav_test')}</a>
          <a href="#news" onClick={close}>{t('nav_news')}</a>
          <a href="#contact" onClick={close}>{t('nav_contact')}</a>
          <select className="lang" aria-label={t('lang_label')} value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="mr">मराठी</option>
          </select>
          <button className="btn btn-accent sm" onClick={() => { close(); onEnquire() }}>{t('enquire')}</button>
        </nav>
        <button className="burger" aria-label={t('menu_label')} onClick={() => setOpen((o) => !o)}>{open ? '✕' : '☰'}</button>
      </div>
    </header>
  )
}
