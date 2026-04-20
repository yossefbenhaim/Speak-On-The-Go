import { useTweaks } from '../providers/TweaksProvider';
import { HOW_HEADER, STAGES, TONES } from '../i18n';

export function StagesGrid() {
  const { lang, tone } = useTweaks();
  const header = HOW_HEADER[lang];
  const title = lang === 'he' ? TONES[tone].section2_he : TONES[tone].section2_en;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="section" id="how">
      <div className="wrap">
        <header className="section-head">
          <div className="section-num">{header.num}</div>
          <h2 className="section-title display">{title}</h2>
          <p className="section-sub">{header.sub}</p>
        </header>

        <div className="steps">
          {STAGES.map((s, i) => (
            <article className="step" key={i}>
              <span className="step-ico">{pad(i + 1)}/09</span>
              <div className="step-num">{i + 1}</div>
              <div className="step-kicker">{lang === 'he' ? s.kicker_he : s.kicker_en}</div>
              <h3>{lang === 'he' ? s.h_he : s.h_en}</h3>
              <p>{lang === 'he' ? s.p_he : s.p_en}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
