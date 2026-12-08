import { useMemo, useState } from 'react'
import { contact } from '../data'
import { useLang } from '../i18n'

// dd/mm/aaaa: só números, barras automáticas, no máximo 8 dígitos
const maskDate = (raw) => {
  const d = raw.replace(/\D/g, '').slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
}

// devolve a chave do erro ou null; data vazia é válida (campo opcional)
const checkDate = (v) => {
  if (!v) return null
  const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!m) return 'errDateFormat'
  const [, dd, mm, yy] = m.map(Number)
  const date = new Date(yy, mm - 1, dd)
  if (date.getFullYear() !== yy || date.getMonth() !== mm - 1 || date.getDate() !== dd) return 'errDateInvalid'
  const today = new Date(); today.setHours(0, 0, 0, 0)
  if (date < today) return 'errDatePast'
  const max = new Date(today); max.setFullYear(max.getFullYear() + 2)
  if (date > max) return 'errDateFar'
  return null
}

export default function Contact() {
  const { T } = useLang()
  const f = T.form
  const [v, setV] = useState({ name: '', brand: '', type: -1, date: '', msg: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); setErr((s) => ({ ...s, [k]: null })) }
  const setDate = (e) => { const date = maskDate(e.target.value); setV((s) => ({ ...s, date })); setErr((s) => ({ ...s, date: null })) }
  const blurDate = () => { const k = v.date && v.date.length === 10 ? checkDate(v.date) : null; if (k) setErr((s) => ({ ...s, date: f[k] })) }

  const message = useMemo(() => {
    const lines = [f.hello, '']
    if (v.name) lines.push(`${f.lName}: ${v.name}`)
    if (v.brand) lines.push(`${f.lBrand}: ${v.brand}`)
    if (v.type >= 0) lines.push(`${f.lType}: ${f.types[v.type]}`)
    if (v.date && !checkDate(v.date)) lines.push(`${f.lDate}: ${v.date}`)
    if (v.msg) lines.push('', `${f.lMsg}: ${v.msg}`)
    return lines.join('\n')
  }, [v, f])

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!v.name.trim()) er.name = f.errName
    if (!v.brand.trim()) er.brand = f.errBrand
    if (v.type < 0) er.type = f.errType
    const dk = checkDate(v.date)
    if (dk) er.date = f[dk]
    setErr(er)
    if (Object.keys(er).length) return
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section className="av-contact" id="contato">
      <div className="av-wrap av-contact-grid">
        <div>
          <p className="av-label rv">{f.label}</p>
          <h2 className="av-h2 rv">{f.title}</h2>
          <p className="av-lead rv">{f.lead}</p>
          <div className="rv">
            <ul className="av-links">
              <li><span>{f.or}</span></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {contact.whatsappDisplay}</a></li>
              <li><a href={contact.agency.url} target="_blank" rel="noreferrer">{T.about.agency} {contact.agency.handle}</a></li>
              <li className="av-socials">
                <a href={contact.instagram.url} target="_blank" rel="noreferrer">Instagram</a>
                <a href={contact.tiktok.url} target="_blank" rel="noreferrer">TikTok</a>
                <a href={contact.pinterest.url} target="_blank" rel="noreferrer">Pinterest</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rv">
          <form className="av-form" onSubmit={submit} noValidate>
            <div className="av-form-head">
              <span><i className="av-rec" /> {f.head}</span>
              <span>{f.headNote}</span>
            </div>

            <label className={`av-field ${err.name ? 'bad' : ''}`}>
              <span><b>01</b>{f.name}<sup>*</sup></span>
              <input value={v.name} onChange={set('name')} autoComplete="name" placeholder={f.phName} aria-invalid={!!err.name} />
              {err.name && <small>{err.name}</small>}
            </label>
            <label className={`av-field ${err.brand ? 'bad' : ''}`}>
              <span><b>02</b>{f.brand}<sup>*</sup></span>
              <input value={v.brand} onChange={set('brand')} autoComplete="organization" placeholder={f.phBrand} aria-invalid={!!err.brand} />
              {err.brand && <small>{err.brand}</small>}
            </label>
            <fieldset className={`av-field ${err.type ? 'bad' : ''}`}>
              <legend><b>03</b>{f.type}<sup>*</sup></legend>
              <div className="av-types">
                {f.types.map((t, i) => (
                  <button
                    type="button"
                    key={t}
                    className={`av-chip ${v.type === i ? 'on' : ''}`}
                    aria-pressed={v.type === i}
                    onClick={() => { setV((s) => ({ ...s, type: i })); setErr((s) => ({ ...s, type: null })) }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {err.type && <small>{err.type}</small>}
            </fieldset>
            <label className={`av-field ${err.date ? 'bad' : ''}`}>
              <span><b>04</b>{f.date}</span>
              <input
                value={v.date}
                onChange={setDate}
                onBlur={blurDate}
                inputMode="numeric"
                maxLength={10}
                placeholder={f.phDate}
                aria-invalid={!!err.date}
              />
              {err.date && <small>{err.date}</small>}
            </label>
            <label className="av-field">
              <span><b>05</b>{f.msg}</span>
              <textarea rows="3" value={v.msg} onChange={set('msg')} placeholder={f.phMsg} />
            </label>
            <div className="av-preview">
              <p>{f.preview}</p>
              <pre data-lenis-prevent>{message}</pre>
            </div>
            <button type="submit" className="av-btn av-btn-full">{f.send} <span aria-hidden="true">↗</span></button>
          </form>
        </div>
      </div>
    </section>
  )
}
