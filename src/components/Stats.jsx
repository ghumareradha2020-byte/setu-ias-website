import { useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'

function Counter({ end }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const step = Math.ceil(end / 60)
    const id = setInterval(() => {
      setN((v) => {
        const nx = Math.min(end, v + step)
        if (nx >= end) clearInterval(id)
        return nx
      })
    }, 25)
    return () => clearInterval(id)
  }, [end])
  return <b>{n.toLocaleString('en-IN')}</b>
}

export default function Stats() {
  const { t } = useLang()
  const items = [[12500, 'stat1'], [850, 'stat2'], [320, 'stat3'], [480, 'stat4']]
  return (
    <section className="stats">
      <div className="wrap">
        <div className="stat-grid">
          {items.map(([n, k]) => <div key={k}><Counter end={n} /><span>{t(k)}</span></div>)}
        </div>
        <small className="muted center">{t('demo_note')}</small>
      </div>
    </section>
  )
}
