import { useTweaks } from '../providers/TweaksProvider';
import { CUSTOMER_COL, RESTAURANT_COL, TWOCOL_HEADER } from '../i18n';

export function RestaurantVsCustomer() {
  const { lang } = useTweaks();
  const header = TWOCOL_HEADER[lang];
  const r = RESTAURANT_COL[lang];
  const c = CUSTOMER_COL[lang];

  return (
    <section className="section alt" id="restaurants">
      <div className="wrap">
        <header className="section-head">
          <div className="section-num">02 / BOTH SIDES</div>
          <h2 className="section-title display">{header.title}</h2>
          <p className="section-sub">{header.sub}</p>
        </header>

        <div className="twocol">
          <div className="col col--accent">
            <span className="col-tag">{r.tag}</span>
            <h3>{r.h}</h3>
            <p className="col-sub">{r.sub}</p>
            <ul className="bullets">
              {r.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="col">
            <span className="col-tag">{c.tag}</span>
            <h3>{c.h}</h3>
            <p className="col-sub">{c.sub}</p>
            <ul className="bullets">
              {c.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
