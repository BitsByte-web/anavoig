import { useMemo, useState } from 'react'
import { contact } from '../data'
import { useLang } from '../i18n'

export default function Contact() {
  const { T } = useLang()
  const f = T.form
  const [v, setV] = useState({ name: '', brand: '', type: -1, date: '', msg: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); setErr((s) => ({ ...s, [k]: null })) }

  const message = useMemo(() => {
    const lines = [f.hello, '']
    if (v.name) lines.push(`${f.lName}: ${v.name}`)
    if (v.brand) lines.push(`${f.lBrand}: ${v.brand}`)
    if (v.type >= 0) lines.push(`${f.lType}: ${f.types[v.type]}`)
    if (v.date) lines.push(`${f.lDate}: ${v.date}`)
    if (v.msg) lines.push('', `${f.lMsg}: ${v.msg}`)
    return lines.join('\n')
  }, [v, f])

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!v.name.trim()) er.name = f.errName
    if (!v.brand.trim()) er.brand = f.errBrand
    if (v.type < 0) er.type = f.errType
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

        <form className="av-form rv" onSubmit={submit} noValidate>
          <label className={err.name ? 'bad' : ''}>
            <span>{f.name}</span>
            <input value={v.name} onChange={set('name')} autoComplete="name" />
            {err.name && <small>{err.name}</small>}
          </label>
          <label className={err.brand ? 'bad' : ''}>
            <span>{f.brand}</span>
            <input value={v.brand} onChange={set('brand')} autoComplete="organization" />
            {err.brand && <small>{err.brand}</small>}
          </label>
          <fieldset className={err.type ? 'bad' : ''}>
            <legend>{f.type}</legend>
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
          <label>
            <span>{f.date}</span>
            <input value={v.date} onChange={set('date')} placeholder="dd/mm" />
          </label>
          <label>
            <span>{f.msg}</span>
            <textarea rows="3" value={v.msg} onChange={set('msg')} />
          </label>
          <div className="av-preview" data-lenis-prevent>
            <p>{f.preview}</p>
            <pre>{message}</pre>
          </div>
          <button type="submit" className="av-btn av-btn-full">{f.send} <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </section>
  )
}
