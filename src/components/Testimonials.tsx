import { useTweaks } from '../providers/TweaksProvider';
import { TESTIMONIALS, TESTIS_HEADER } from '../i18n';

export function Testimonials() {
  const { lang } = useTweaks();
  const h = TESTIS_HEADER[lang];

  return (
    <section className="section alt">
      <div className="wrap">
        <header className="section-head">
          <div className="section-num">{h.num}</div>
          <h2 className="section-title display">{h.title}</h2>
        </header>

        <div className="testis">
          {TESTIMONIALS.map((t, i) => (
            <article className="testi" key={i}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-quote">{lang === 'he' ? t.quote_he : t.quote_en}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initial}</div>
                <div className="testi-meta">
                  <strong>{lang === 'he' ? t.name_he : t.name_en}</strong>
                  <span>{lang === 'he' ? t.meta_he : t.meta_en}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
