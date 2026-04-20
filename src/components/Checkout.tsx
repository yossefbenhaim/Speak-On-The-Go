import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CHECKOUT_COPY,
  CHECKOUT_HOSTS,
  CHECKOUT_LANGS,
  CHECKOUT_TIMES,
  COUPONS,
  PLANS,
  type Billing,
  type Plan,
} from '../i18n';

type PayMethod = 'paypal' | 'card';

interface Props {
  billing: Billing;
  selectedId: string;
  onSuccess: (code: string) => void;
}

export function Checkout({ billing, selectedId, onSuccess }: Props) {
  const plan: Plan = useMemo(
    () => PLANS[billing].find((p) => p.id === selectedId) ?? PLANS[billing][0],
    [billing, selectedId],
  );

  const [qty, setQty] = useState(2);
  const [coupon, setCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [couponMsgColor, setCouponMsgColor] = useState<string | undefined>(undefined);
  const [discount, setDiscount] = useState(0);
  const [payMethod, setPayMethod] = useState<PayMethod>('paypal');
  const [selectedLang, setSelectedLang] = useState('en');
  const [selectedHost, setSelectedHost] = useState('');

  // PayPal SDK lazy load placeholder — original HTML did not actually load SDK,
  // it just showed a yellow button. We preserve that "inline PayPal button" behavior
  // and expose a hook so PayPal SDK can later be injected if desired.
  const paypalMountRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    // Reserved for future PayPal SDK injection; the mock button below still works.
    // See: https://developer.paypal.com/sdk/js/reference/
  }, [paypalMountRef]);

  const subtotal = plan.priceValue ?? 0;
  const discountAmount = Math.round(subtotal * discount);
  const total = subtotal - discountAmount;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    const entry = COUPONS[code];
    if (entry) {
      setDiscount(entry.discount);
      setCouponMsg(entry.msg);
      setCouponMsgColor(undefined);
    } else if (code) {
      setDiscount(0);
      setCouponMsg(CHECKOUT_COPY.couponInvalid);
      setCouponMsgColor('var(--accent)');
    } else {
      setDiscount(0);
      setCouponMsg('');
      setCouponMsgColor(undefined);
    }
  };

  const pay = () => {
    const code = 'SOTW-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    onSuccess(code);
  };

  const descShort =
    plan.desc.length > 50 ? plan.desc.slice(0, 48) + '…' : plan.desc;
  const qtyLabel = qty + (qty === 1 ? CHECKOUT_COPY.qtySingle : CHECKOUT_COPY.qtyPlural);

  return (
    <div className="checkout">
      {/* LEFT: form */}
      <div className="checkout-left">
        <div className="checkout-step">{CHECKOUT_COPY.step}</div>
        <h3>{CHECKOUT_COPY.where}</h3>

        <div className="form-grid">
          <div className="field">
            <label>{CHECKOUT_COPY.fieldName}</label>
            <input type="text" placeholder={CHECKOUT_COPY.phName} />
          </div>
          <div className="field">
            <label>{CHECKOUT_COPY.fieldPhone}</label>
            <input type="tel" placeholder={CHECKOUT_COPY.phPhone} />
            <span className="hint">{CHECKOUT_COPY.hintPhone}</span>
          </div>
          <div className="field full">
            <label>{CHECKOUT_COPY.fieldEmail}</label>
            <input type="email" placeholder={CHECKOUT_COPY.phEmail} />
          </div>
          <div className="field">
            <label>{CHECKOUT_COPY.fieldVenue}</label>
            <input type="text" placeholder={CHECKOUT_COPY.phVenue} />
          </div>
          <div className="field">
            <label>{CHECKOUT_COPY.fieldDate}</label>
            <input type="date" />
          </div>
          <div className="field">
            <label>{CHECKOUT_COPY.fieldTime}</label>
            <select>
              {CHECKOUT_TIMES.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>{CHECKOUT_COPY.fieldQty}</label>
            <div className="qty">
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <input
                type="number"
                value={qty}
                min={1}
                max={12}
                onChange={(e) => {
                  const v = parseInt(e.target.value) || 1;
                  setQty(Math.max(1, Math.min(12, v)));
                }}
              />
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setQty((q) => Math.min(12, q + 1))}
              >
                +
              </button>
            </div>
          </div>
          <div className="field full">
            <label>
              {CHECKOUT_COPY.fieldLang}{' '}
              <span className="label-optional">{CHECKOUT_COPY.fieldLangHint}</span>
            </label>
            <div className="lang-picker" role="radiogroup" aria-label="Language">
              {CHECKOUT_LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  className={`lang-btn ${selectedLang === l.code ? 'is-active' : ''}`}
                  role="radio"
                  aria-checked={selectedLang === l.code}
                  onClick={() => setSelectedLang(l.code)}
                >
                  <span className="lang-flag">{l.flag}</span>
                  <span className="lang-txt">
                    <b>{l.name}</b>
                    <em>{l.he}</em>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="field full">
            <label>
              {CHECKOUT_COPY.fieldHost}{' '}
              <span className="label-optional">{CHECKOUT_COPY.fieldHostHint}</span>
            </label>
            <div className="host-picker" role="radiogroup" aria-label="Host preference">
              {CHECKOUT_HOSTS.map((h) => {
                const isActive = selectedHost === h.value;
                const style = h.tint
                  ? ({ ['--tint' as string]: h.tint } as React.CSSProperties)
                  : undefined;
                return (
                  <button
                    key={h.value || 'any'}
                    type="button"
                    className={`host-chip ${isActive ? 'is-active' : ''}`}
                    data-host={h.value}
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setSelectedHost(h.value)}
                  >
                    <span
                      className={`host-avatar ${h.any ? 'host-avatar--any' : ''}`}
                      style={style}
                    >
                      {h.avatar}
                    </span>
                    <span className="host-meta">
                      <span className="host-name">{h.name}</span>
                      <span className="host-sub">{h.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="field full">
            <label>{CHECKOUT_COPY.fieldNotes}</label>
            <textarea rows={2} placeholder={CHECKOUT_COPY.phNotes}></textarea>
          </div>
        </div>
      </div>

      {/* RIGHT: summary + pay */}
      <div className="checkout-right">
        <h3>{CHECKOUT_COPY.summaryTitle}</h3>

        <div className="summary-plan">
          <div>
            <div className="summary-plan-name">{plan.name}</div>
            <div className="summary-plan-desc">{descShort}</div>
          </div>
          <div className="summary-plan-price">{plan.priceLabel}</div>
        </div>

        <div className="summary-row">
          <span>{CHECKOUT_COPY.sumQty}</span>
          <span>{qtyLabel}</span>
        </div>
        <div className="summary-row">
          <span>{CHECKOUT_COPY.sumSubtotal}</span>
          <span>{'₪' + subtotal.toLocaleString()}</span>
        </div>
        {discount > 0 ? (
          <div className="summary-row">
            <span>{CHECKOUT_COPY.sumDiscount}</span>
            <span style={{ color: 'var(--accent)' }}>
              {'-₪' + discountAmount.toLocaleString()}
            </span>
          </div>
        ) : null}

        <div className="coupon-row">
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder={CHECKOUT_COPY.couponPh}
          />
          <button onClick={applyCoupon}>{CHECKOUT_COPY.couponApply}</button>
        </div>
        <div className="coupon-msg" style={{ color: couponMsgColor }}>
          {couponMsg}
        </div>

        <div className="summary-row total">
          <span>{CHECKOUT_COPY.sumTotal}</span>
          <span>{'₪' + total.toLocaleString()}</span>
        </div>

        {/* Payment methods */}
        <div className="pay-methods" role="tablist" aria-label="Payment method">
          <button
            className="pay-method"
            aria-pressed={payMethod === 'paypal'}
            onClick={() => setPayMethod('paypal')}
          >
            <span className="pay-method-logo logo-paypal">
              <em className="logo-paypal-pp">PP</em>
            </span>
            {CHECKOUT_COPY.payPaypal}
          </button>
          <button
            className="pay-method"
            aria-pressed={payMethod === 'card'}
            onClick={() => setPayMethod('card')}
          >
            <span className="pay-method-logo logo-card">CC</span>
            {CHECKOUT_COPY.payCard}
          </button>
        </div>

        {/* PayPal panel */}
        <div className={`pay-panel ${payMethod !== 'paypal' ? 'hidden' : ''}`}>
          <div className="pay-panel-title">{CHECKOUT_COPY.payPaypalTitle}</div>
          <p style={{ margin: '0 0 6px' }}>{CHECKOUT_COPY.payPaypalDesc}</p>
          <div ref={paypalMountRef} />
          <button className="pay-paypal-btn" onClick={pay}>
            <span className="pp-logo">
              <span className="pp-blue">Pay</span>
              <span className="pp-skyblue">Pal</span>
            </span>
            <span>{CHECKOUT_COPY.payPaypalCta}</span>
          </button>
        </div>

        {/* Card panel */}
        <div className={`pay-panel ${payMethod !== 'card' ? 'hidden' : ''}`}>
          <div className="pay-panel-title">{CHECKOUT_COPY.payCardTitle}</div>
          <div className="form-grid">
            <div className="field full">
              <label>{CHECKOUT_COPY.cardNumLabel}</label>
              <input type="text" placeholder={CHECKOUT_COPY.cardNumPh} />
            </div>
            <div className="field">
              <label>{CHECKOUT_COPY.cardExpLabel}</label>
              <input type="text" placeholder={CHECKOUT_COPY.cardExpPh} />
            </div>
            <div className="field">
              <label>{CHECKOUT_COPY.cardCvcLabel}</label>
              <input type="text" placeholder={CHECKOUT_COPY.cardCvcPh} />
            </div>
          </div>
          <button
            className="btn btn-block"
            style={{ marginTop: 14 }}
            onClick={pay}
          >
            {CHECKOUT_COPY.cardPay} {'₪' + total.toLocaleString()}
            <span className="arrow">→</span>
          </button>
        </div>

        <div className="trust">
          <div className="trust-row">{CHECKOUT_COPY.trust1}</div>
          <div className="trust-row">{CHECKOUT_COPY.trust2}</div>
          <div className="trust-row">{CHECKOUT_COPY.trust3}</div>
        </div>
      </div>
    </div>
  );
}
