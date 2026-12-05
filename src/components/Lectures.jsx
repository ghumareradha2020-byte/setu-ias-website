import { useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

const LECTURES_DATA = [
  {
    id: 'lec-1',
    exam: 'UPSC / IAS',
    title: {
      en: 'Indian Polity & Constitution — Governance & Civil Services',
      hi: 'भारतीय राजव्यवस्था और संविधान — शासन और सिविल सेवा',
      mr: 'भारतीय राज्यघटना आणि शासन — नागरी सेवा मार्गदर्शन'
    },
    faculty: {
      en: 'SETU IAS Senior Faculty',
      hi: 'SETU IAS वरिष्ठ संकाय',
      mr: 'SETU IAS ज्येष्ठ मार्गदर्शक'
    },
    duration: '46 min',
    thumb: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=85',
    videoUrl: 'https://www.youtube.com/embed/KWgnspCYj-8'
  },
  {
    id: 'lec-2',
    exam: 'MPSC',
    title: {
      en: 'MPSC Student Roadmap — Rajyaseva & Combined Prelims Strategy',
      hi: 'MPSC विद्यार्थी रोडमैप — राज्यसेवा और संयुक्त प्रीलिम्स रणनीति',
      mr: 'MPSC विद्यार्थी दिशादर्शक — राज्यसेवा व संयुक्त पूर्व परीक्षा रणनीती'
    },
    faculty: {
      en: 'SETU MPSC Mentors',
      hi: 'SETU MPSC मेंटर्स',
      mr: 'SETU MPSC मार्गदर्शक'
    },
    duration: '52 min',
    thumb: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85',
    videoUrl: 'https://www.youtube.com/embed/FYk1XgHJ9bw'
  },
  {
    id: 'lec-3',
    exam: 'IPS / UPSC',
    title: {
      en: 'IPS Leadership, Internal Security & Ethics Case Studies',
      hi: 'IPS नेतृत्व, आंतरिक सुरक्षा और नीतिशास्त्र केस स्टडी',
      mr: 'IPS नेतृत्व, अंतर्गत सुरक्षा आणि नीतिशास्त्र केस स्टडी'
    },
    faculty: {
      en: 'SETU Guidance Board',
      hi: 'SETU मार्गदर्शन मंडल',
      mr: 'SETU मार्गदर्शन मंडळ'
    },
    duration: '39 min',
    thumb: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85',
    videoUrl: 'https://www.youtube.com/embed/BDJo9lv2VzQ'
  }
]

const TABS = ['ALL', 'UPSC', 'MPSC', 'IPS']

export default function Lectures() {
  const { t, tx } = useLang()
  const [selectedTab, setSelectedTab] = useState('ALL')
  const [playingLecture, setPlayingLecture] = useState(null)

  const visibleLectures = selectedTab === 'ALL'
    ? LECTURES_DATA
    : LECTURES_DATA.filter((item) => item.exam.toUpperCase().includes(selectedTab))

  return (
    <section id="lectures" className="section lectures-sec">
      <div className="wrap">
        <div className="lectures-head">
          <div>
            <span className="badge" style={{ background: 'var(--mint)', color: 'var(--navy)', fontWeight: 700 }}>{t('lec_badge')}</span>
            <h2>{t('lec_title')}</h2>
            <p className="muted">{t('lec_sub')}</p>
          </div>
          <div className="lectures-tabs" role="tablist" aria-label={t('lec_filter_aria')}>
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={'lec-tab' + (selectedTab === tab ? ' active' : '')}
                onClick={() => setSelectedTab(tab)}
              >
                {tab === 'ALL' ? t('lec_tab_all') : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="lectures-grid">
          {visibleLectures.map((lec) => (
            <article key={lec.id} className="lec-card" onClick={() => setPlayingLecture(lec)}>
              <div className="lec-poster">
                <img src={lec.thumb} alt={tx(lec.title)} loading="lazy" />
                <span className="lec-play">▶ {t('lec_play')}</span>
                <span className="lec-dur">{lec.duration}</span>
              </div>
              <div className="lec-info">
                <span className="lec-tag">{lec.exam}</span>
                <h3>{tx(lec.title)}</h3>
                <p>{tx(lec.faculty)}</p>
              </div>
            </article>
          ))}
        </div>

        {playingLecture && (
          <div className="lec-modal-bg" onClick={() => setPlayingLecture(null)}>
            <div className="lec-modal" onClick={(e) => e.stopPropagation()}>
              <div className="lec-modal-bar">
                <h3>{tx(playingLecture.title)}</h3>
                <button type="button" className="lec-close" onClick={() => setPlayingLecture(null)} aria-label={t('lec_close_aria')}>✕</button>
              </div>
              <iframe
                src={playingLecture.videoUrl + '?autoplay=1&rel=0'}
                title={tx(playingLecture.title)}
                className="lec-video"
                style={{ height: 460, border: 0, width: '100%' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
