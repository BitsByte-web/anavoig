import { brands, stats } from '../data'
import { useLang } from '../i18n'

export default function Kit() {
  const { T, lang } = useLang()
  const row = [...brands, ...brands]
  return (
    <section className="av-kit" id="midia-kit">
      <div className="av-wrap">
        <p className="av-label rv">{T.kit.label}</p>
        <h2 className="av-h2 rv">{T.kit.title}</h2>
        {/* TODO: engajamento, alcance e público — pedir prints do Insights à cliente */}
        <div className="av-stats">
          <div className="rv">
            <div className="av-stat">
              <strong>{lang === 'en' ? stats.followersEn : stats.followers}</strong>
              <span>{T.kit.followers}</span>
            </div>
          </div>
          <div className="rv">
            <div className="av-stat">
              <strong>{stats.posts}</strong>
              <span>{T.kit.posts}</span>
            </div>
          </div>
          <div className="rv">
            <div className="av-stat">
              <strong className="av-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="1em" height="1em"><path fill="currentColor" d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3.1 3.2.1z"/><path fill="var(--ink)" d="M10.4 15.6l-3.2-3.2 1.3-1.3 1.9 1.9 5-5 1.3 1.3z"/></svg>
              </strong>
              <span>{T.kit.verified}</span>
            </div>
          </div>
        </div>

        <p className="av-kit-sub rv">{T.kit.brandsTitle}</p>
      </div>
      <div className="av-marquee" aria-label={brands.join(', ')}>
        <div className="av-marquee-track">
          {row.map((b, i) => <span key={i} aria-hidden={i >= brands.length}>{b}</span>)}
        </div>
        <div className="av-marquee-track rev" aria-hidden="true">
          {[...row].reverse().map((b, i) => <span key={i}>{b}</span>)}
        </div>
      </div>
      <div className="av-wrap">
        <p className="av-kit-sub rv">{T.kit.formatsTitle}</p>
        <ul className="av-formats rv">
          {T.kit.formats.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </section>
  )
}
