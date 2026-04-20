import { useTweaks } from '../providers/TweaksProvider';
import { CONTACT, CONTACT_TIMES } from '../i18n';

export function ContactForm() {
  const { lang } = useTweaks();
  const t = CONTACT[lang];

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="cta-block">
          <div>
            <span className="label">{t.label}</span>
            <h3>{t.h}</h3>
            <p>{t.p}</p>
            <div
              style={{
                fontFamily: 'var(--mono-font)',
                fontSize: 11,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                opacity: 0.7,
                marginTop: 10,
              }}
            >
              {t.hotline}
            </div>
          </div>

          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              alert(t.alert);
            }}
          >
            <div className="field">
              <label>{t.venueLabel}</label>
              <input type="text" placeholder={t.venuePh} />
            </div>
            <div className="field">
              <label>{t.personLabel}</label>
              <input type="text" placeholder={t.personPh} />
            </div>
            <div className="field">
              <label>{t.phoneLabel}</label>
              <input type="text" placeholder={t.phonePh} />
            </div>
            <div className="field">
              <label>{t.peakLabel}</label>
              <select>
                {CONTACT_TIMES.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn">
              {t.submit}
              <span className="arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
