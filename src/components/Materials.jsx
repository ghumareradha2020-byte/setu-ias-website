import { useMemo, useState } from 'react'
import { MATERIALS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'
import { store } from '../utils/storage.js'

export default function Materials({ toast }) {
  const { t, tx } = useLang()
  const [q, setQ] = useState('')
  const [sub, setSub] = useState('all')
  const [sort, setSort] = useState('az')
  const [bm, setBm] = useState(() => store.get('setu_bm', []))
  const subjects = [...new Set(MATERIALS.map((m) => m.sub))]

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return MATERIALS
      .filter((m) => (sub === 'all' || m.sub === sub) && 
        (!s || Object.values(m.title).join(' ').toLowerCase().includes(s) || t(m.sub).toLowerCase().includes(s)))
      .sort((a, b) => (sort === 'pages' ? b.pages - a.pages : tx(a.title).localeCompare(tx(b.title))))
  }, [q, sub, sort, bm, t, tx])

  const toggle = (id) => {
    const next = bm.includes(id) ? bm.filter((x) => x !== id) : [...bm, id]
    toast(t(bm.includes(id) ? 'removed_msg' : 'saved_msg'))
    setBm(next); store.set('setu_bm', next)
  }
  const download = (m) => {
    const blob = new Blob([`SETU IAS – STUDY NOTES\n\n${tx(m.title)}\n\nSubject: ${t(m.sub)} | Pages: ${m.pages}`], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = `SETU-IAS-${m.id}.txt`; a.click()
    URL.revokeObjectURL(a.href); toast(t('dl_msg'))
  }

  return (
    <section id="material" className="section">
      <div className="wrap">
        <h2>{t('mat_title')}</h2>
        <div className="toolbar">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search_ph')} />
          <select value={sub} onChange={(e) => setSub(e.target.value)}>
            <option value="all">{t('all_subjects')}</option>
            {subjects.map((s) => <option key={s} value={s}>{t(s)}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="az">{t('sort_az')}</option>
            <option value="pages">{t('sort_pages')}</option>
          </select>
        </div>
        <div className="grid g3">
          {list.length === 0 && <p className="muted">{t('no_result')}</p>}
          {list.map((m) => (
            <article className="card mat photo-card" key={m.id}>
              {m.img && (
                <div className="card-thumb-wrap">
                  <img src={m.img} alt={tx(m.title)} loading="lazy" />
                  <span className="tag card-float-tag">{t(m.sub)}</span>
                </div>
              )}
              <div className="photo-card-body">
                {!m.img && <span className="tag">{t(m.sub)}</span>}
                <h3>{tx(m.title)}</h3>
                <p>{m.pages} {t('pages')}</p>
                <div className="row">
                  <button className="btn btn-accent sm" onClick={() => download(m)}>⬇ {t('download')}</button>
                  <button className={'icon-btn' + (bm.includes(m.id) ? ' on' : '')} onClick={() => toggle(m.id)} aria-label={t('saved_msg')}>
                    {bm.includes(m.id) ? '★' : '☆'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
