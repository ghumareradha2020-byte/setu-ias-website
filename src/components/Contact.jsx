import { useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'
import EnquiryForm from './EnquiryForm.jsx'

const CONTACT_BG_SLIDES = [
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1800&q=85'
]

export default function Contact({ toast }) {
  const { t } = useLang()
  const [bgIdx, setBgIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setBgIdx((prev) => (prev + 1) % CONTACT_BG_SLIDES.length)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="contact" className="section contact-bg-sec">
      {CONTACT_BG_SLIDES.map((src, idx) => (
        <div
          key={src}
          className={'contact-bg-slide' + (idx === bgIdx ? ' active' : '')}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="contact-bg-overlay" />
      <div className="wrap two contact-inner">
        <div className="contact-info-box">
          <h2>{t('contact_title')}</h2>
          <p>📍 {t('addr')}</p>
          <p>📞 +91 9699689749</p>
          <p>✉️ info@setuias.example</p>
        </div>
        <div className="card contact-form-card"><EnquiryForm toast={toast} /></div>
      </div>
    </section>
  )
}
