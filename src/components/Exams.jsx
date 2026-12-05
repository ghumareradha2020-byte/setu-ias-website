import { EXAMS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'

export default function Exams({ onExam }) {
  const { t, tx } = useLang()
  return (
    <section id="exams" className="section">
      <div className="wrap">
        <h2>{t('exams_title')}</h2>
        <p className="muted">{t('exams_sub')}</p>
        <div className="grid g3">
          {EXAMS.map((e) => (
            <article className="card photo-card" key={e.id}>
              {e.img && (
                <div className="card-thumb-wrap">
                  <img src={e.img} alt={tx(e.name)} loading="lazy" />
                  <span className="card-float-ico">{e.icon}</span>
                </div>
              )}
              <div className="photo-card-body">
                <h3>{tx(e.name)}</h3>
                <p>{tx(e.desc)}</p>
                <button className="btn btn-accent sm" onClick={() => onExam(e)}>{t('explore')} →</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
