import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTweaks } from '../providers/TweaksProvider';
import {
  HERO,
  HERO_CTA,
  LANG_CHIPS,
  ROTATOR_EN,
  ROTATOR_HE,
  SCENE,
  TONES,
} from '../i18n';

export function Hero() {
  const { lang, tone } = useTweaks();
  const t = HERO[lang];
  const toneCopy = TONES[tone];
  const h1 = lang === 'he' ? toneCopy.h1_he : toneCopy.h1_en;
  const lede = lang === 'he' ? toneCopy.lede_he : toneCopy.lede_en;

  const rotatorList = lang === 'he' ? ROTATOR_HE : ROTATOR_EN;
  const [rotIdx, setRotIdx] = useState(0);
  const [rotOpacity, setRotOpacity] = useState(1);

  useEffect(() => {
    // when language changes, rotator index stays; the list length is the same
    const id = window.setInterval(() => {
      setRotOpacity(0);
      window.setTimeout(() => {
        setRotIdx((i) => (i + 1) % rotatorList.length);
        setRotOpacity(1);
      }, 280);
    }, 2600);
    return () => window.clearInterval(id);
  }, [rotatorList.length]);

  // When language/tone changes, the rotator word text is taken from the current list at current index
  // If tone overrides the em (h1[1]) with a fixed phrase (e.g. "served with coffee"), that phrase
  // becomes the rotator base. The original HTML builds the rotator from whatever is in <em>.
  // We follow the same pattern: show the rotator word based on the active list.
  const rotatorWord = rotatorList[rotIdx % rotatorList.length];

  const scene = SCENE[lang];

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="kicker">
              <span className="kicker-dot"></span>
              <span>{t.kicker}</span>
            </span>

            <h1 className="h1 display" lang={lang}>
              {h1[0]}{' '}
              <em>
                <span
                  className="rotator"
                  style={{ opacity: rotOpacity, transition: 'opacity 260ms ease', display: 'inline-block' }}
                >
                  {rotatorWord}
                </span>
              </em>
              {h1[2]}
            </h1>

            <div className="lang-strip" aria-label={t.langsLabel}>
              <span className="lang-strip-label">{t.langsLabel}</span>
              {LANG_CHIPS.map((chip) => (
                <span key={chip} className="lang-chip">
                  {chip}
                </span>
              ))}
            </div>

            <p className="lede" lang={lang}>
              {lede}
            </p>

            <div className="hero-ctas">
              <a href="#contact" className="btn">
                {HERO_CTA[lang][tone]}
                <span className="arrow">→</span>
              </a>
              <Link to="/#how" className="btn btn-ghost">
                {t.seeHow}
              </Link>
            </div>

            <div className="hero-meta">
              <div>
                <strong>
                  {t.metaSessionNum}{' '}
                  <span style={{ fontSize: 13, fontWeight: 500 }}>min</span>
                </strong>
                <span>{t.metaSession}</span>
              </div>
              <div>
                <strong>{t.metaAddonNum}</strong>
                <span>{t.metaAddon}</span>
              </div>
              <div>
                <strong>{t.metaHostsNum}</strong>
                <span>{t.metaHosts}</span>
              </div>
            </div>
          </div>

          {/* Scene visual */}
          <div className="scene" aria-hidden="true">
            <div className="scene-receipt">
              <h4>Table 14</h4>
              <div className="row">
                <span>Flat white</span>
                <span>16.00</span>
              </div>
              <div className="row">
                <span>Shakshuka</span>
                <span>52.00</span>
              </div>
              <div className="row">
                <span>OJ, fresh</span>
                <span>22.00</span>
              </div>
              <div className="row" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                <span>+ Chat w/ Emily</span>
                <span>55.00</span>
              </div>
              <div className="row total">
                <span>TOTAL</span>
                <span>145.00</span>
              </div>
              <div className="stamp">SPEAKING ✓</div>
            </div>

            <div className="scene-coffee">
              <span>
                {scene.coffee.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < scene.coffee.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </span>
            </div>

            <div className="scene-bubble">
              <span>{scene.bubble}</span>
              <span className="scene-bubble-tag">{scene.bubbleTag}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
