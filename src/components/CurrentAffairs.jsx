import { useState } from 'react'
import { NEWS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'

export default function CurrentAffairs({ onNews }) {
  const { t, tx } = useLang()
  const [cat, setCat] = useState('all')
  const cats = ['all', ...new Set(NEWS.map((n) => n.cat))]
  const list = NEWS.filter((n) => cat === 'all' || n.cat === cat).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <section id="news" className="section">
      <div className="wrap">
        <h2>{t('news_title')}</h2>
        <div className="chips">
          {cats.map((c) => (
            <button key={c} className={'chip' + (c === cat ? ' on' : '')} onClick={() => setCat(c)}>
              {c === 'all' ? t('cat_all') : t(c)}
            </button>
          ))}
        </div>
        <div className="grid g3">
          {list.map((n) => (
            <article className="card news photo-card" key={n.id}>
              {n.img && (
                <div className="card-thumb-wrap">
                  <img src={n.img} alt={tx(n.title)} loading="lazy" />
                </div>
              )}
              <div className="photo-card-body">
                <div>
                  <small>{t(n.cat)} • {n.date}</small>
                </div>
                <h3 style={{ marginTop: 8 }}>{tx(n.title)}</h3>
                <button className="btn btn-ghost sm" onClick={() => onNews(n)}>{t('read_more')}</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
