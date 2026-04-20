import { useState } from 'react';
import { useTweaks } from '../providers/TweaksProvider';
import { FAQ as FAQ_ITEMS, FAQ_HEADER } from '../i18n';

export function FAQ() {
  const { lang } = useTweaks();
  const h = FAQ_HEADER[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section" id="faq">
      <div className="wrap-narrow">
        <header className="section-head">
          <div className="section-num">{h.num}</div>
          <h2 className="section-title display">{h.title}</h2>
        </header>

        <div className="faq">
          {FAQ_ITEMS.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div className="faq-item" data-open={String(isOpen)} key={i}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                >
                  <span>{lang === 'he' ? f.q_he : f.q_en}</span>
                  <span className="faq-icon">+</span>
                </button>
                <div className="faq-a">
                  <p>{lang === 'he' ? f.a_he : f.a_en}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
