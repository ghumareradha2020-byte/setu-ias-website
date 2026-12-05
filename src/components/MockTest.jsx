import { useEffect, useState } from 'react'
import { QUESTIONS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'
import { store } from '../utils/storage.js'

const TEST_SECONDS = 300
const NEG = 0.25
const MOCKTEST_BANNER_IMG = 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=85'
const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')

export default function MockTest() {
  const { lang, t, tx } = useLang()
  const opts = lang === 'hi' ? ['क', 'ख', 'ग', 'घ'] : lang === 'mr' ? ['अ', 'ब', 'क', 'ड'] : ['A', 'B', 'C', 'D']
  const [phase, setPhase] = useState('start')
  const [i, setI] = useState(0)
  const [ans, setAns] = useState({})
  const [rev, setRev] = useState({})
  const [left, setLeft] = useState(TEST_SECONDS)

  const calc = (a) => {
    let c = 0, w = 0, sk = 0
    QUESTIONS.forEach((q, k) => { if (a[k] === undefined) sk++; else if (a[k] === q.a) c++; else w++ })
    return { c, w, sk, score: (c - w * NEG).toFixed(2) }
  }
  const finish = () => {
    const r = calc(ans)
    const hist = store.get('setu_scores', [])
    hist.push({ d: new Date().toISOString(), score: r.score })
    store.set('setu_scores', hist.slice(-20))
    setPhase('result')
  }
  const start = () => { setAns({}); setRev({}); setI(0); setLeft(TEST_SECONDS); setPhase('run') }

  useEffect(() => {
    if (phase !== 'run') return
    const id = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(id)
  }, [phase])
  useEffect(() => { if (phase === 'run' && left <= 0) finish() }, [left, phase]) // eslint-disable-line

  let body
  if (phase === 'start') {
    body = (
      <div className="mocktest-intro">
        <div className="mocktest-hero-photo">
          <img src={MOCKTEST_BANNER_IMG} alt={t('test_title')} loading="lazy" />
          <div className="mocktest-hero-overlay">
            <span className="mocktest-chip">{t('mt_badge')}</span>
            <h3>{t('mt_img_cap')}</h3>
          </div>
        </div>
        <div className="mocktest-start-footer">
          <p className="muted">{t('test_sub')}</p>
          <button className="btn btn-accent" style={{ marginTop: 14 }} onClick={start}>{t('start_test')}</button>
        </div>
      </div>
    )
  } else if (phase === 'run') {
    const q = QUESTIONS[i]
    body = (
      <>
        <div className="tophead">
          <b>{t('question')} {i + 1}/{QUESTIONS.length}</b>
          <span className="timer">⏱ {t('time_left')}: {fmt(Math.max(left, 0))}</span>
        </div>
        <h3 style={{ color: 'var(--navy)' }}>{tx(q.q)}</h3>
        {q.o.map((o, k) => (
          <button key={k} className={'opt' + (ans[i] === k ? ' sel' : '')} onClick={() => setAns({ ...ans, [i]: k })}>
            {opts[k]}. {tx(o)}
          </button>
        ))}
        <div className="pal">
          {QUESTIONS.map((_, k) => (
            <button key={k} onClick={() => setI(k)}
              className={(rev[k] ? 'rev' : ans[k] !== undefined ? 'ans' : '') + (k === i ? ' cur' : '')}>{k + 1}</button>
          ))}
        </div>
        <div className="navrow">
          <button className="btn btn-line sm" disabled={i === 0} onClick={() => setI(i - 1)}>← {t('prev')}</button>
          <button className="btn btn-line sm" onClick={() => setRev({ ...rev, [i]: !rev[i] })}>🚩 {t('mark')}</button>
          <button className="btn btn-line sm" onClick={() => { const a = { ...ans }; delete a[i]; setAns(a) }}>{t('clear')}</button>
          <button className="btn btn-line sm" disabled={i === QUESTIONS.length - 1} onClick={() => setI(i + 1)}>{t('next')} →</button>
          <button className="btn btn-accent sm" style={{ marginLeft: 'auto' }}
            onClick={() => { if (window.confirm(t('confirm_submit'))) finish() }}>{t('submit')}</button>
        </div>
      </>
    )
  } else {
    const { c, w, sk, score } = calc(ans)
    const pct = c / QUESTIONS.length
    const msg = pct >= 0.8 ? t('msg_great') : pct >= 0.4 ? t('msg_ok') : t('msg_low')
    body = (
      <>
        <div style={{ textAlign: 'center' }}>
          <h3>{t('result')}</h3>
          <div className="scorebig">{score} / {QUESTIONS.length}</div>
          <p>{msg}</p>
        </div>
        <div className="resgrid">
          <div><b>{c}</b>{t('correct')}</div>
          <div><b>{w}</b>{t('wrong')}</div>
          <div><b>{sk}</b>{t('skipped')}</div>
          <div><b>−{NEG}</b>{t('mt_neg_lbl')}</div>
        </div>
        {QUESTIONS.map((q, k) => (
          <div className="exp" key={k}>
            <b>{k + 1}. {tx(q.q)}</b><br />
            {t('your_ans')}: {ans[k] === undefined ? t('not_answered') : tx(q.o[ans[k]])} {ans[k] === q.a ? '✅' : ans[k] === undefined ? '' : '❌'}<br />
            {t('right_ans')}: <b>{tx(q.o[q.a])}</b><br />
            <i>{t('explanation')}: {tx(q.e)}</i>
          </div>
        ))}
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <button className="btn btn-accent" onClick={start}>{t('retake')}</button>
        </div>
      </>
    )
  }

  return (
    <section id="mocktest" className="section alt">
      <div className="wrap">
        <h2>{t('test_title')}</h2>
        <div className="card testbox mocktest-card">{body}</div>
      </div>
    </section>
  )
}
