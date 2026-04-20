import { useTweaks } from '../providers/TweaksProvider';
import { VIDEO_HEADER } from '../i18n';

export function VideoPlaceholder() {
  const { lang } = useTweaks();
  const v = VIDEO_HEADER[lang];

  return (
    <section className="section" id="video">
      <div className="wrap-narrow">
        <header className="section-head">
          <div className="section-num">{v.num}</div>
          <h2 className="section-title display">{v.title}</h2>
          <p className="section-sub">{v.sub}</p>
        </header>

        <div className="video-frame" role="button" tabIndex={0} aria-label="Play demo">
          <div className="video-frame-inner">
            <span className="video-badge">{v.badge}</span>
            <div className="play-btn" aria-hidden="true">
              ▶
            </div>
            <span className="video-caption">{v.caption}</span>
            <span className="video-ts">{v.ts}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
