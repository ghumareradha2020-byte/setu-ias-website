import { useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

const SERVICE_BACKGROUNDS = [
  {
    id: 'ias',
    localUrl: '/media/bg-ias.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1920&q=90',
    badgeKey: 'cs_bg_ias_badge',
    captionKey: 'cs_bg_ias_cap'
  },
  {
    id: 'mpsc-student',
    localUrl: '/media/bg-mpsc-student.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1920&q=90',
    badgeKey: 'cs_bg_mpsc_badge',
    captionKey: 'cs_bg_mpsc_cap'
  },
  {
    id: 'ips',
    localUrl: '/media/bg-ips.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1920&q=90',
    badgeKey: 'cs_bg_ips_badge',
    captionKey: 'cs_bg_ips_cap'
  },
  {
    id: 'upsc-mpsc-class',
    localUrl: '/media/bg-upsc-mpsc.jpg',
    fallbackUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=90',
    badgeKey: 'cs_bg_class_badge',
    captionKey: 'cs_bg_class_cap'
  }
]

const UPCOMING_BATCHES = [
  {
    id: 'upsc-cse',
    batchKey: 'cs_b1_name',
    targetKey: 'cs_b1_target',
    modeKey: 'cs_b1_mode',
    daysLeft: 32,
    statusKey: 'cs_b1_status'
  },
  {
    id: 'mpsc-rajyaseva',
    batchKey: 'cs_b2_name',
    targetKey: 'cs_b2_target',
    modeKey: 'cs_b2_mode',
    daysLeft: 18,
    statusKey: 'cs_b2_status'
  },
  {
    id: 'mpsc-combined',
    batchKey: 'cs_b3_name',
    targetKey: 'cs_b3_target',
    modeKey: 'cs_b3_mode',
    daysLeft: 11,
    statusKey: 'cs_b3_status'
  }
]

const LOCALE_MAP = {
  mr: 'mr-IN',
  hi: 'hi-IN',
  en: 'en-IN'
}

const TARGET_STORAGE_KEY = 'setu_coming_soon_target_32d'

function getOrCreateTargetTimestamp() {
  try {
    const saved = window.localStorage.getItem(TARGET_STORAGE_KEY)
    const parsed = saved ? Number(saved) : NaN
    if (Number.isFinite(parsed) && parsed > Date.now()) {
      return parsed
    }
    const future = Date.now() + 32 * 24 * 60 * 60 * 1000
    window.localStorage.setItem(TARGET_STORAGE_KEY, String(future))
    return future
  } catch {
    return Date.now() + 32 * 24 * 60 * 60 * 1000
  }
}

function computeRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now())
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds }
}

const pad2 = (n) => String(n).padStart(2, '0')

export default function ComingSoonBanner({ onEnquire }) {
  const { lang, t } = useLang()
  const [targetMs] = useState(() => getOrCreateTargetTimestamp())
  const [now, setNow] = useState(() => new Date())
  const [remaining, setRemaining] = useState(() => computeRemaining(targetMs))
  const [bgIndex, setBgIndex] = useState(0)
  const [useLocalMedia, setUseLocalMedia] = useState(false)

  useEffect(() => {
    const probe = new Image()
    probe.onload = () => setUseLocalMedia(true)
    probe.onerror = () => setUseLocalMedia(false)
    probe.src = SERVICE_BACKGROUNDS[0].localUrl
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
      setRemaining(computeRemaining(targetMs))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetMs])

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % SERVICE_BACKGROUNDS.length)
    }, 4800)
    return () => clearInterval(slideTimer)
  }, [])

  const locale = LOCALE_MAP[lang] || 'en-IN'
  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }).format(now)

  const formattedTime = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(now)

  const activeSlide = SERVICE_BACKGROUNDS[bgIndex]

  return (
    <section id="coming-soon" aria-label={t('cs_heading')}>
      <div className="live-ticker" role="region" aria-label={t('cs_latest_badge')}>
        <div className="wrap ticker-flex">
          <span className="ticker-badge">{t('cs_latest_badge')}</span>
          <div className="ticker-track">
            {t('cs_ticker_prefix')} <b>{remaining.days}</b> {t('cs_ticker_suffix')}
          </div>
        </div>
      </div>

      <div className="cs-banner">
        {SERVICE_BACKGROUNDS.map((slide, idx) => {
          const url = useLocalMedia ? slide.localUrl : slide.fallbackUrl
          return (
            <div
              key={slide.id}
              className={'cs-bg-photo' + (idx === bgIndex ? ' active' : '')}
              style={{ backgroundImage: `url(${url})` }}
              aria-hidden="true"
            />
          )
        })}

        <div className="cs-clear-tint" aria-hidden="true" />

        <div className="wrap cs-inner">
          <div className="cs-clock-pill" aria-live="polite">
            <span className="cs-live-dot" aria-hidden="true" />
            <span>{formattedDate}</span>
            <span className="cs-sep">•</span>
            <strong>{formattedTime}</strong>
          </div>

          <div className="cs-service-pill">{t(activeSlide.badgeKey)}</div>

          <h1 className="cs-heading">{t('cs_heading')}</h1>
          <p className="cs-sub">{t(activeSlide.captionKey)}</p>

          <div className="cs-timer-row" role="timer" aria-live="polite">
            <div className="cs-unit">
              <span className="cs-val">{pad2(remaining.days)}</span>
              <span className="cs-lbl">{t('cs_days_left')}</span>
            </div>
            <div className="cs-unit">
              <span className="cs-val">{pad2(remaining.hours)}</span>
              <span className="cs-lbl">{t('cs_hours')}</span>
            </div>
            <div className="cs-unit">
              <span className="cs-val">{pad2(remaining.minutes)}</span>
              <span className="cs-lbl">{t('cs_minutes')}</span>
            </div>
            <div className="cs-unit">
              <span className="cs-val">{pad2(remaining.seconds)}</span>
              <span className="cs-lbl">{t('cs_seconds')}</span>
            </div>
          </div>

          <div className="cs-actions">
            <a href="#lectures" className="btn btn-accent">▶ {t('cs_watch_lec')}</a>
            <button type="button" className="btn btn-ghost cs-ghost-btn" onClick={onEnquire}>
              {t('cs_book_counselling')}
            </button>
          </div>

          <div className="cs-indicators" aria-label={t('cs_slide_sel')}>
            {SERVICE_BACKGROUNDS.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={'cs-dot' + (idx === bgIndex ? ' active' : '')}
                onClick={() => setBgIndex(idx)}
                aria-label={t(slide.badgeKey)}
              />
            ))}
          </div>

          <div className="cs-schedule-card">
            <div className="cs-schedule-head">
              <strong>📅 {t('cs_sched_title')}</strong>
              <span>{t('cs_early_bird')}</span>
            </div>
            <div className="cs-schedule-table-wrap">
              <table className="cs-schedule-table">
                <thead>
                  <tr>
                    <th>{t('cs_col_batch')}</th>
                    <th>{t('cs_col_target')}</th>
                    <th>{t('cs_col_mode')}</th>
                    <th>{t('cs_starts_in')}</th>
                    <th>{t('cs_col_status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {UPCOMING_BATCHES.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{t(b.batchKey)}</strong></td>
                      <td>{t(b.targetKey)}</td>
                      <td>{t(b.modeKey)}</td>
                      <td><strong>{b.daysLeft} {t('cs_days_word')}</strong></td>
                      <td><span className="status-pill">{t(b.statusKey)}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
