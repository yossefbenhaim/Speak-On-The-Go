import type { Billing } from '../i18n';
import { PRICING_PAGE } from '../i18n';

interface Props {
  billing: Billing;
  onChange: (b: Billing) => void;
}

export function TierToggle({ billing, onChange }: Props) {
  return (
    <div className="billing-toggle" role="tablist" aria-label="Billing type">
      <button
        aria-pressed={billing === 'once'}
        onClick={() => onChange('once')}
      >
        {PRICING_PAGE.billing.once}
      </button>
      <button
        aria-pressed={billing === 'sub'}
        onClick={() => onChange('sub')}
      >
        {PRICING_PAGE.billing.sub} <span className="badge">{PRICING_PAGE.billing.subBadge}</span>
      </button>
      <button
        aria-pressed={billing === 'venue'}
        onClick={() => onChange('venue')}
      >
        {PRICING_PAGE.billing.venue}
      </button>
    </div>
  );
}
