import { useTweaks } from '../providers/TweaksProvider';
import { HOSTS, HOSTS_HEADER } from '../i18n';

export function HostsGrid() {
  const { lang } = useTweaks();
  const h = HOSTS_HEADER[lang];

  return (
    <section className="section" id="hosts">
      <div className="wrap">
        <header className="section-head">
          <div className="section-num">{h.num}</div>
          <h2 className="section-title display">{h.title}</h2>
          <p className="section-sub">{h.sub}</p>
        </header>

        <div className="hosts-grid">
          {HOSTS.map((host, i) => (
            <article className="host-card" tabIndex={0} key={i}>
              <div className="host-card-frame">
                <span className="host-card-rank">{host.rank}</span>
                <span className="host-card-country">{host.flag}</span>
                <span className="host-card-portrait">{host.initial}</span>
                <span className="host-card-hp">{host.hp}</span>
              </div>
              <div className="host-card-body">
                <h4 className="host-card-name">
                  {lang === 'he' ? host.name_he : host.name_en}
                  <span style={{ opacity: 0.5, fontSize: 14 }}> · {host.country}</span>
                </h4>
                <div className="host-card-langs">
                  {host.langs.map((l, j) => (
                    <span className="hlang" key={j}>
                      <span className="hlang-flag">{l.flag}</span>
                      <span className="hlang-name">{l.name}</span>
                      <span className="hlang-level">{l.level}</span>
                    </span>
                  ))}
                </div>
                <p className="host-card-style">
                  {lang === 'he' ? host.style_he : host.style_en}
                </p>
                <div className="host-card-moves">
                  {host.moves.map((m, j) => (
                    <div className="host-card-move" key={j}>
                      <strong>{lang === 'he' ? m.he : m.en}</strong>
                      <span>{m.dmg}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
