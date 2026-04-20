import { Link } from 'react-router-dom';
import { useTweaks } from '../providers/TweaksProvider';
import { FOOTER } from '../i18n';

interface FooterProps {
  variant?: 'home' | 'pricing';
}

export function Footer({ variant = 'home' }: FooterProps) {
  const { lang } = useTweaks();
  const t = FOOTER[lang];

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div>{t.text}</div>
          <div className="footer-links">
            {variant === 'home' ? (
              <>
                <a href="#">Instagram</a>
                <a href="#">TikTok</a>
                <a href="#">{t.privacy}</a>
              </>
            ) : (
              <>
                <Link to="/">{t.back}</Link>
                <a href="#">{t.privacy}</a>
                <a href="#">{t.terms}</a>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
