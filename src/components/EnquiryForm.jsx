import { useState } from 'react'
import { EXAMS } from '../data/data.js'
import { useLang } from '../context/LanguageContext.jsx'
import { store } from '../utils/storage.js'

// Put your WhatsApp number here (country code + number, no + or spaces)
const WA_NUMBER = '919699689749'

export default function EnquiryForm({ compact = false, defaultExam, onDone, toast }) {
  const { t, tx } = useLang()
  const [f, setF] = useState({ name: '', phone: '', email: '', exam: defaultExam || EXAMS[0].id, message: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (f.name.trim().length < 3) e.name = 'err_name'
    if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = 'err_phone'
    if (!compact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'err_email'
    setErr(e)
    return Object.keys(e).length === 0
  }
  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const all = store.get('setu_enquiries', [])
    all.push({ ...f, date: new Date().toISOString() })
    store.set('setu_enquiries', all)
    setF({ name: '', phone: '', email: '', exam: defaultExam || EXAMS[0].id, message: '' })
    toast(t('ok_sent'))
    onDone && onDone()
    // To receive these by email, post them to a free service such as Formspree (see README).
  }
  const whatsapp = () => {
    if (!validate()) return
    const text = `SETU IAS enquiry\nName: ${f.name}\nPhone: ${f.phone}\nExam: ${f.exam}\n${f.message}`
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>{t('f_name')}<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <div className="err">{err.name && t(err.name)}</div>
      <label>{t('f_phone')}<input value={f.phone} onChange={set('phone')} inputMode="numeric" maxLength={10} autoComplete="tel" /></label>
      <div className="err">{err.phone && t(err.phone)}</div>
      {!compact && (
        <>
          <label>{t('f_email')}<input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
          <div className="err">{err.email && t(err.email)}</div>
          <label>{t('f_exam')}
            <select value={f.exam} onChange={set('exam')}>
              {EXAMS.map((e) => <option key={e.id} value={e.id}>{tx(e.name)}</option>)}
            </select>
          </label>
          <label>{t('f_msg')}<textarea rows={3} value={f.message} onChange={set('message')} /></label>
        </>
      )}
      <button className="btn btn-accent" type="submit">{compact ? t('pop_btn') : t('f_send')}</button>
      {!compact && <button className="btn btn-wa" type="button" onClick={whatsapp}>💬 {t('f_wa')}</button>}
    </form>
  )
}
