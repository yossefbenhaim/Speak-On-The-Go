import { useTweaks } from '../providers/TweaksProvider';
import { MARQUEE } from '../i18n';

export function MarqueeStrip() {
  const { lang } = useTweaks();
  const items = MARQUEE[lang];

  const renderSpan = (ariaHidden = false) => (
    <span aria-hidden={ariaHidden || undefined}>
      {items.map((text, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 40 }}>
          {text} <span className="dot"></span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {renderSpan(false)}
        {renderSpan(true)}
      </div>
    </div>
  );
}
