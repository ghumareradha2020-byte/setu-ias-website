import { useLang } from '../context/LanguageContext.jsx'

const ITEMS = [
  [
    'study',
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
    'f1_t',
    'f1_d'
  ],
  [
    'test',
    'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80',
    'f2_t',
    'f2_d'
  ],
  [
    'news',
    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
    'f3_t',
    'f3_d'
  ],
  [
    'mentor',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    'f4_t',
    'f4_d'
  ]
]

export default function Features() {
  const { t } = useLang()
  return (
    <section className="section alt">
      <div className="wrap">
        <h2>{t('why_title')}</h2>
        <div className="grid g4">
          {ITEMS.map(([key, imgUrl, h, d]) => (
            <article className="card imgcard" key={key}>
              <img src={imgUrl} alt={t(h)} loading="lazy" />
              <div><h3>{t(h)}</h3><p>{t(d)}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
