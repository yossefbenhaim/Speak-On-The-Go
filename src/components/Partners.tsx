import { useTweaks } from '../providers/TweaksProvider';
import { PARTNERS, PARTNERS_HEADER, PARTNERS_NEXT } from '../i18n';

export function Partners() {
  const { lang } = useTweaks();
  const h = PARTNERS_HEADER[lang];

  return (
    <section className="section alt" id="partners">
      <div className="wrap">
        <header className="section-head">
          <div className="section-num">{h.num}</div>
          <h2 className="section-title display">{h.title}</h2>
          <p className="section-sub">{h.sub}</p>
        </header>

        <div className="partners-grid">
          {PARTNERS.map((p, i) => (
            <div className="partner" key={i}>
              {p.name.split('\n').map((line, j, arr) => (
                <span key={j}>
                  {line}
                  {j < arr.length - 1 && <br />}
                </span>
              ))}
              <span className="tag">{lang === 'he' ? p.tag_he : p.tag_en}</span>
            </div>
          ))}
          <div
            className="partner"
            style={{
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
              fontSize: 16,
            }}
          >
            {PARTNERS_NEXT[lang]}
          </div>
        </div>
      </div>
    </section>
  );
}
