import { useState } from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { TierToggle } from '../components/TierToggle';
import { TierCards } from '../components/TierCards';
import { Checkout } from '../components/Checkout';
import { SuccessModal } from '../components/SuccessModal';
import {
  CHECKOUT_COPY,
  PLANS,
  PRICING_FAQ,
  PRICING_FAQ_HEADER,
  PRICING_PAGE,
  TRUST_CELLS,
  type Billing,
} from '../i18n';

function defaultSelected(billing: Billing): string {
  const plans = PLANS[billing];
  return (plans.find((p) => p.featured) ?? plans[0]).id;
}

export function PricingPage() {
  const [billing, setBilling] = useState<Billing>('once');
  const [selectedId, setSelectedId] = useState<string>(defaultSelected('once'));
  const [successOpen, setSuccessOpen] = useState(false);
  const [orderCode, setOrderCode] = useState('SOTW-——————');

  const changeBilling = (b: Billing) => {
    setBilling(b);
    setSelectedId(defaultSelected(b));
  };

  return (
    <>
      <Nav onPricing />

      {/* Page header */}
      <section className="page-hdr">
        <div className="wrap">
          <span className="kicker">
            <span className="kicker-dot"></span>
            <span>{PRICING_PAGE.kicker}</span>
          </span>
          <h1 className="page-title display">
            {PRICING_PAGE.title_pre}
            <em>{PRICING_PAGE.title_em}</em>
            {PRICING_PAGE.title_post}
          </h1>
          <p className="page-sub">{PRICING_PAGE.sub}</p>

          <TierToggle billing={billing} onChange={changeBilling} />
        </div>
      </section>

      {/* Tier cards */}
      <section>
        <div className="wrap">
          <TierCards
            billing={billing}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="compare-strip">
            <span>
              {PRICING_PAGE.compareStrip.before}
              {PRICING_PAGE.compareStrip.parts.map((p, i) =>
                p.bold ? <strong key={i}>{p.text}</strong> : <span key={i}>{p.text}</span>,
              )}
            </span>
            <a href="#faq" style={{ fontWeight: 700, color: 'var(--accent)' }}>
              {PRICING_PAGE.compareStrip.more}
            </a>
          </div>
        </div>
      </section>

      {/* Checkout */}
      <section className="section alt" id="checkout">
        <div className="wrap">
          <header className="section-head">
            <div className="section-num">{CHECKOUT_COPY.headNum}</div>
            <h2 className="section-title display">{CHECKOUT_COPY.headTitle}</h2>
            <p className="section-sub">{CHECKOUT_COPY.headSub}</p>
          </header>

          <Checkout
            billing={billing}
            selectedId={selectedId}
            onSuccess={(code) => {
              setOrderCode(code);
              setSuccessOpen(true);
            }}
          />

          <div className="trust-strip">
            {TRUST_CELLS.map((t, i) => (
              <div className="trust-cell" key={i}>
                <div className="trust-cell-ico">{t.ico}</div>
                <h4>{t.h}</h4>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="wrap-narrow">
          <header className="section-head">
            <div className="section-num">{PRICING_FAQ_HEADER.num}</div>
            <h2 className="section-title display">{PRICING_FAQ_HEADER.title}</h2>
          </header>
          <div className="faq-mini">
            {PRICING_FAQ.map((f, i) => (
              <details open={i === 0} key={i}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer variant="pricing" />

      <SuccessModal
        open={successOpen}
        code={orderCode}
        onClose={() => setSuccessOpen(false)}
      />
    </>
  );
}
