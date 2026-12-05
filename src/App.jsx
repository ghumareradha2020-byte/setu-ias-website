import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from './context/LanguageContext.jsx'
import Header from './components/Header.jsx'
import ComingSoonBanner from './components/ComingSoonBanner.jsx'
import Hero from './components/Hero.jsx'
import Lectures from './components/Lectures.jsx'
import Stats from './components/Stats.jsx'
import Exams from './components/Exams.jsx'
import Features from './components/Features.jsx'
import Materials from './components/Materials.jsx'
import MockTest from './components/MockTest.jsx'
import CurrentAffairs from './components/CurrentAffairs.jsx'
import Stories from './components/Stories.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import EnquiryForm from './components/EnquiryForm.jsx'

export default function App() {
  const { t, tx } = useLang()
  const [modal, setModal] = useState(null) // {type:'popup'|'enquiry'|'exam'|'news', data}
  const [toastMsg, setToastMsg] = useState('')
  const timer = useRef()
  const [bgIndex, setBgIndex] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(0.99, Math.max(0, window.scrollY / maxScroll))
      setBgIndex(Math.floor(ratio * 4))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  const toast = useCallback((m) => {
    setToastMsg(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastMsg(''), 2800)
  }, [])
  const close = useCallback(() => setModal(null), [])

  // Welcome popup: once per browser session, after 4 seconds
  useEffect(() => {
    if (sessionStorage.getItem('setu_popup')) return
    const id = setTimeout(() => {
      sessionStorage.setItem('setu_popup', '1')
      setModal({ type: 'popup' })
    }, 4000)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      <div className="scroll-bg-stage" aria-hidden="true">
        {[
          'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1800&q=80',
          'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=80',
          'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80',
          'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1800&q=80'
        ].map((src, idx) => (
          <div
            key={src}
            className={'scroll-bg-slide' + (bgIndex === idx ? ' active' : '')}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="scroll-bg-veil" />
      </div>
      <Header onEnquire={() => setModal({ type: 'enquiry' })} />
      <main>
        <ComingSoonBanner onEnquire={() => setModal({ type: 'enquiry' })} />
        <Hero />
        <Lectures />
        <Stats />
        <Exams onExam={(e) => setModal({ type: 'exam', data: e })} />
        <Features />
        <Materials toast={toast} />
        <MockTest />
        <CurrentAffairs onNews={(n) => setModal({ type: 'news', data: n })} />
        <section className="banner" style={{ backgroundImage: 'linear-gradient(rgba(15, 61, 94, 0.86), rgba(13, 148, 136, 0.84)), url(https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1600&q=80)' }}>
          <div className="wrap">
            <h2>{t('cta_title')}</h2>
            <p>{t('cta_sub')}</p>
            <button className="btn btn-accent" onClick={() => setModal({ type: 'enquiry' })}>{t('enquire')}</button>
          </div>
        </section>
        <Stories />
        <Contact toast={toast} />
      </main>
      <Footer />
      <a
        href="https://wa.me/919699689749?text=Hello%20SETU%20IAS%2C%20I%20want%20details%20about%20the%20upcoming%20IAS%2FMPSC%20batch."
        target="_blank"
        rel="noreferrer"
        className="wa-float"
        aria-label={t('wa_aria')}
      >
        💬 {t('wa_float_btn')}
      </a>

      {modal?.type === 'popup' && (
        <Modal onClose={close} className="pop">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt={t('pop_title')} />
          <h3>{t('pop_title')}</h3>
          <p>{t('pop_sub')}</p>
          <EnquiryForm compact toast={toast} onDone={close} />
        </Modal>
      )}
      {modal?.type === 'enquiry' && (
        <Modal onClose={close}>
          <h3>{t('contact_title')}</h3>
          <EnquiryForm toast={toast} onDone={close} defaultExam={modal.data?.id} />
        </Modal>
      )}
      {modal?.type === 'exam' && (
        <Modal onClose={close}>
          {modal.data.img && <img src={modal.data.img} alt={tx(modal.data.name)} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,marginBottom:12}} />}
          <h3>{modal.data.icon} {tx(modal.data.name)}</h3>
          <p>{tx(modal.data.desc)}</p>
          <p><b>{t('eligibility')}:</b> {tx(modal.data.elig)}</p>
          <p><b>{t('pattern')}:</b> {tx(modal.data.pat)}</p>
          <p><b>{t('syllabus')}:</b> {tx(modal.data.syl)}</p>
          <button className="btn btn-accent" style={{ marginTop: 14, width: '100%' }}
            onClick={() => setModal({ type: 'enquiry', data: modal.data })}>{t('get_guidance')}</button>
        </Modal>
      )}
      {modal?.type === 'news' && (
        <Modal onClose={close}>
          {modal.data.img && <img src={modal.data.img} alt={tx(modal.data.title)} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,marginBottom:12}} />}
          <small>{t(modal.data.cat)} • {modal.data.date}</small>
          <h3 style={{ marginTop: 8 }}>{tx(modal.data.title)}</h3>
          <p>{tx(modal.data.body)}</p>
        </Modal>
      )}
      <div className={'toast' + (toastMsg ? ' show' : '')}>{toastMsg}</div>
    </>
  )
}
