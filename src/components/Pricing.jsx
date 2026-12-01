import { Link } from "react-router-dom";
import { Check, Minus, Clock, RefreshCw } from "lucide-react";
import { BRAND } from "../config";
import { useCurrency } from "../lib/currency";
import CurrencyToggle from "./CurrencyToggle";

export const quoteLink = (service, pkgName) =>
  `/contact?service=${service.categorySlug}&sub=${service.slug}${pkgName ? `&package=${encodeURIComponent(pkgName)}` : ""}`;

function SpecValue({ value }) {
  if (value === true) return <Check size={18} className="yes" aria-label="Included" />;
  if (value === false) return <Minus size={18} className="no" aria-label="Not included" />;
  return value;
}

// Sticky package selector (Fiverr-style). `tier` state is owned by the page so the mobile bar can share it.
export function PricingPanel({ service, tier, setTier }) {
  const { format } = useCurrency();
  const pkg = service.packages[tier];
  return (
    <div className="pkg-panel glass" id="order">
      <div className="pkg-tabs" role="tablist" aria-label="Packages">
        {service.packages.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            id={`tab-${p.name}`}
            aria-selected={i === tier}
            aria-controls="pkg-body"
            onClick={() => setTier(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="pkg-body" id="pkg-body" role="tabpanel" aria-labelledby={`tab-${pkg.name}`}>
        <div className="pkg-top">
          <h2>{pkg.headline}</h2>
          {pkg.popular && <span className="pop-pill">Most popular</span>}
        </div>
        <div className="pkg-price">
          <strong>{format(pkg.usd, pkg.pkr)}</strong>
          <span>starting price</span>
          <CurrencyToggle />
        </div>
        <p className="pkg-desc">{pkg.desc}</p>
        <div className="pkg-meta">
          <span><Clock size={16} aria-hidden="true" /> {pkg.delivery}-day delivery</span>
          <span><RefreshCw size={16} aria-hidden="true" /> {pkg.revisions} {pkg.revisions === 1 ? "revision" : "revisions"}</span>
        </div>
        <ul className="pkg-specs">
          {service.specs.map((row) => {
            const v = row.values[tier];
            const off = v === false || v === "None" || v === "-";
            return (
              <li key={row.label} className={off ? "off" : undefined}>
                {off ? <Minus size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
                <span>
                  {typeof v === "string" && !off ? (
                    <>
                      {row.label}: <b>{v}</b>
                    </>
                  ) : (
                    <>
                      {row.label}
                      {off && <span className="sr-only"> (not included)</span>}
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="pkg-actions">
          <Link to={quoteLink(service, pkg.name)} className="btn btn-primary block">
            Continue with {pkg.name}
          </Link>
          <Link to={quoteLink(service)} className="btn btn-secondary block">
            Ask for a custom quote
          </Link>
        </div>
        <p className="pkg-fine">
          Fixed price for the scope listed. Third-party fees such as hosting or API usage are paid to the provider.
        </p>
      </div>
    </div>
  );
}

export function AsideHelp() {
  return (
    <div className="aside-help">
      <strong>Not sure which package fits?</strong>
      Send us a message on{" "}
      <a className="link" href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>{" "}
      and we will help you choose. We reply within 24 hours.
    </div>
  );
}

export function CompareTable({ service, onChoose }) {
  const { format } = useCurrency();
  return (
    <div className="compare-wrap">
      <table className="compare">
        <caption className="sr-only">Compare {service.title} packages</caption>
        <thead>
          <tr>
            <th scope="col"><CurrencyToggle /></th>
            {service.packages.map((p) => (
              <th key={p.name} scope="col" className={p.popular ? "pop" : undefined}>
                <span className="tier">{p.name}</span>
                <span className="tier-h">{p.headline}</span>
                <span className="tier-p">{format(p.usd, p.pkr)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Delivery</th>
            {service.packages.map((p) => <td key={p.name} className={p.popular ? "pop" : undefined}>{p.delivery} days</td>)}
          </tr>
          <tr>
            <th scope="row">Revisions</th>
            {service.packages.map((p) => <td key={p.name} className={p.popular ? "pop" : undefined}>{p.revisions}</td>)}
          </tr>
          {service.specs.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((v, i) => (
                <td key={i} className={service.packages[i].popular ? "pop" : undefined}><SpecValue value={v} /></td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            {service.packages.map((p, i) => (
              <td key={p.name} className={p.popular ? "pop" : undefined}>
                <Link
                  to={quoteLink(service, p.name)}
                  className={`btn sm ${p.popular ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => onChoose?.(i)}
                >
                  Choose {p.name}
                </Link>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export function Addons({ addons }) {
  const { format } = useCurrency();
  return (
    <ul className="addons">
      {addons.map((a) => (
        <li key={a.name} className="addon">
          <div>
            <strong>{a.name}</strong>
            {(a.note || a.days) && (
              <small>
                {[a.note, a.days ? `adds ${a.days} ${a.days === 1 ? "day" : "days"}` : null].filter(Boolean).join(", ")}
              </small>
            )}
          </div>
          <span className="price">+{format(a.usd, a.pkr)}</span>
        </li>
      ))}
    </ul>
  );
}
