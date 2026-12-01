import { useCurrency } from "../lib/currency";

// Hidden automatically when only one currency is enabled in src/config.js.
export default function CurrencyToggle() {
  const { currency, setCurrency, currencies } = useCurrency();
  if (currencies.length < 2) return null;
  return (
    <div className="cur" role="group" aria-label="Currency">
      {currencies.map((c) => (
        <button key={c} type="button" aria-pressed={c === currency} onClick={() => setCurrency(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}
