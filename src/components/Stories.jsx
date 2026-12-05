import { TESTIMONIALS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'

const ASPIRANT_GALLERY = [
  {
    id: 'asp-1',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYg1A3BVE0sQCUYdDOACnfip3ARSD4z4tyFlr5VyH-9pnLHjyGUqnc_Og&s=10',
    fallback: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&w=900&q=85',
    badge: 'MPSC',
    roleKey: 'asp_1_r',
    textKey: 'asp_1_t',
    name: 'Aarti Patil'
  },
  {
    id: 'asp-2',
    img: 'https://i.pinimg.com/564x/e9/bd/86/e9bd8653c8b49bf7d4b240205e4c29fa.jpg',
    fallback: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    badge: 'UPSC CSE',
    roleKey: 'asp_2_r',
    textKey: 'asp_2_t',
    name: 'Rahul Jadhav'
  },
  {
    id: 'asp-3',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROyH8SKPI0S6HrzvfwwKdMNaX1z-_XpD-HaFPEiJ-ZN_cAtlnRtPY2iac&s=10',
    fallback: 'https://images.unsplash.com/photo-1614289371518-722f2615943d?auto=format&fit=crop&w=900&q=85',
    badge: 'MPSC • UPSC',
    roleKey: 'asp_3_r',
    textKey: 'asp_3_t',
    name: 'Sneha Kulkarni'
  }
]

export default function Stories() {
  const { t } = useLang()
  return (
    <section className="section aspirant-sec">
      <div className="wrap">
        <span className="badge" style={{ background: 'var(--mint)', color: 'var(--navy)', fontWeight: 700 }}>{t('asp_badge')}</span>
        <h2>{t('story_title')}</h2>
        <p className="muted">{t('asp_sub')}</p>
        <div className="grid g3">
          {ASPIRANT_GALLERY.map((item, idx) => {
            const baseStory = TESTIMONIALS[idx] || {}
            return (
              <article className="card story aspirant-card" key={item.id}>
                <div className="aspirant-img-wrap">
                  <img
                    src={item.img}
                    alt={baseStory.name || item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = item.fallback
                    }}
                  />
                  <span className="aspirant-pill">{item.badge}</span>
                </div>
                <div className="aspirant-body">
                  <h3>{baseStory.name || item.name}</h3>
                  <small className="muted">{t(item.roleKey)}</small>
                  <p style={{ marginTop: 10 }}>“{t(item.textKey)}”</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
