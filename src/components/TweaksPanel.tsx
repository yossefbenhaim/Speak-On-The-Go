import { useState } from 'react';
import { useTweaks } from '../providers/TweaksProvider';
import { TWEAKS_PANEL } from '../i18n';

export function TweaksPanel() {
  const { variant, tone, lang, setVariant, setTone, setLang } = useTweaks();
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <button
          className="tweaks-toggle-fab"
          aria-label="Open tweaks panel"
          onClick={() => setOpen(true)}
        >
          ✦
        </button>
      )}
      <div className={`tweaks-panel ${open ? 'open' : ''}`} role="dialog" aria-label="Tweaks">
        <div className="tweaks-title">
          <span>{TWEAKS_PANEL.title}</span>
          <button className="tweaks-close" aria-label="Close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <div className="tweaks-group">
          <span className="tweaks-label">{TWEAKS_PANEL.style}</span>
          <div className="tweaks-options">
            {TWEAKS_PANEL.styleOptions.map((o) => (
              <button
                key={o.value}
                aria-pressed={variant === o.value}
                onClick={() => setVariant(o.value)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tweaks-group">
          <span className="tweaks-label">{TWEAKS_PANEL.tone}</span>
          <div className="tweaks-options">
            {TWEAKS_PANEL.toneOptions.map((o) => (
              <button
                key={o.value}
                aria-pressed={tone === o.value}
                onClick={() => setTone(o.value)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tweaks-group">
          <span className="tweaks-label">{TWEAKS_PANEL.lang}</span>
          <div className="tweaks-options" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {TWEAKS_PANEL.langOptions.map((o) => (
              <button
                key={o.value}
                aria-pressed={lang === o.value}
                onClick={() => setLang(o.value)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
