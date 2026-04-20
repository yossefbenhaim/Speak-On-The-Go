import { Link } from 'react-router-dom';
import { useTweaks } from '../providers/TweaksProvider';
import { NAV } from '../i18n';

interface NavProps {
  /** if true, pricing link highlights as current */
  onPricing?: boolean;
}

export function Nav({ onPricing = false }: NavProps) {
  const { lang, setLang } = useTweaks();
  const t = NAV[lang];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          <span>Speak On The Go</span>
        </Link>
        <div className="nav-links">
          <Link to="/#how">{t.how}</Link>
          <Link to="/#hosts">{t.hosts}</Link>
          {!onPricing && <Link to="/#restaurants">{t.restaurants}</Link>}
          <Link to={onPricing ? '/#faq' : '#faq'}>{t.faq}</Link>
          <Link
            to="/pricing"
            className="nav-pricing"
            style={onPricing ? { color: 'var(--accent)', fontWeight: 700 } : undefined}
          >
            {t.pricing}
          </Link>
        </div>
        <div className="nav-right">
          <button
            className="lang-toggle"
            onClick={() => setLang(lang === 'he' ? 'en' : 'he')}
          >
            {t.langToggle}
          </button>
          {onPricing ? (
            <a href="#checkout" className="btn" style={{ padding: '10px 16px', fontSize: 13 }}>
              {t.pricingBookNow}
              <span className="arrow">→</span>
            </a>
          ) : (
            <Link to="/pricing" className="btn" style={{ padding: '10px 16px', fontSize: 13 }}>
              {t.bookPay}
              <span className="arrow">→</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
