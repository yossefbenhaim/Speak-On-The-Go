import type { Billing, Plan } from '../i18n';
import { PLANS, PRICING_PAGE } from '../i18n';

interface Props {
  billing: Billing;
  selectedId: string;
  onSelect: (id: string) => void;
}

export function TierCards({ billing, selectedId, onSelect }: Props) {
  const plans: Plan[] = PLANS[billing];

  return (
    <div className="pricing">
      {plans.map((p) => (
        <article
          className={`plan ${p.featured ? 'featured' : ''}`}
          data-plan={p.id}
          key={p.id}
        >
          {p.ribbon ? <span className="plan-ribbon">{p.ribbon}</span> : null}
          <div className="plan-tag">{p.tag}</div>
          <h3 className="plan-name">{p.name}</h3>
          <p className="plan-desc">{p.desc}</p>
          <div className="plan-price">
            <span className="amt">{p.priceLabel}</span>
            <span className="unit">{p.unit}</span>
          </div>
          <div className="plan-was">{p.was || ''}</div>
          <ul className="plan-bullets">
            {p.bullets.map((b, j) => (
              <li key={j}>{b}</li>
            ))}
          </ul>
          <button
            className="btn plan-cta"
            onClick={() => {
              onSelect(p.id);
              // Scroll checkout into view, matching the original HTML behavior
              document
                .getElementById('checkout')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            {p.priceValue === null
              ? PRICING_PAGE.cta.contactUs
              : selectedId === p.id
              ? PRICING_PAGE.cta.selected
              : PRICING_PAGE.cta.choose}
            <span className="arrow">→</span>
          </button>
        </article>
      ))}
    </div>
  );
}
