import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { PRICING } from "../config";

const KEY = "quantai_currency";
const CurrencyContext = createContext(null);

function initial() {
  const allowed = PRICING.currencies;
  try {
    const saved = localStorage.getItem(KEY);
    if (allowed.includes(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  return allowed.includes(PRICING.defaultCurrency) ? PRICING.defaultCurrency : allowed[0];
}

export function toPkr(usd, pkr) {
  if (typeof pkr === "number") return pkr;
  const step = PRICING.pkrRoundTo || 1;
  return Math.max(step, Math.round((usd * PRICING.usdToPkr) / step) * step);
}

export function formatMoney(currency, usd, pkr) {
  if (currency === "PKR") return `Rs ${toPkr(usd, pkr).toLocaleString("en-US")}`;
  return `$${usd.toLocaleString("en-US")}`;
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(initial);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, currency);
    } catch {
      /* storage blocked */
    }
  }, [currency]);
  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      currencies: PRICING.currencies,
      format: (usd, pkr) => formatMoney(currency, usd, pkr),
    }),
    [currency]
  );
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
