import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Clock, RefreshCw, Tag, LifeBuoy, FileCheck2 } from "lucide-react";
import { BRAND } from "../config";
import { getCategory, getSub, getRef } from "../lib/catalog";
import { useCurrency } from "../lib/currency";
import { useSeo, breadcrumbLd } from "../lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";
import { ServiceCard } from "../components/Cards";
import { PricingPanel, AsideHelp, CompareTable, Addons, quoteLink } from "../components/Pricing";
import Faq from "../components/Faq";
import CtaBand from "../components/CtaBand";
import Img from "../components/Img";
import NotFound from "./NotFound";

export default function ServicePage() {
  const { slug, sub: subSlug } = useParams();
  const category = getCategory(slug);
  const service = getSub(slug, subSlug);
  const { format } = useCurrency();
  const popular = service ? Math.max(0, service.packages.findIndex((p) => p.popular)) : 0;
  const [tier, setTier] = useState(popular);

  useEffect(() => setTier(popular), [service?.key, popular]);
  useEffect(() => {
    if (!service) return undefined;
    document.body.classList.add("has-mbar");
    return () => document.body.classList.remove("has-mbar");
  }, [service]);

  const crumbs =
    category && service
      ? [
          { to: "/", label: "Home" },
          { to: "/services", label: "Services" },
          { to: category.path, label: category.title },
          { to: service.path, label: service.title },
        ]
      : [];

  useSeo({
    title: service ? `${service.title} | ${category.title}` : "Page not found",
    description: service ? `${service.short} Packages from ${format(service.from)}, delivery from ${service.fastest} days.` : undefined,
    jsonLd: service
      ? {
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbLd(crumbs),
            {
              "@type": "Service",
              name: service.title,
              description: service.intro,
              serviceType: category.title,
              provider: { "@type": "Organization", name: BRAND.name, url: `https://${BRAND.site}` },
              offers: service.packages.map((p) => ({
                "@type": "Offer",
                name: `${p.name}: ${p.headline}`,
                price: p.usd,
                priceCurrency: "USD",
              })),
            },
          ],
        }
      : null,
  });

  if (!category || !service) return <NotFound />;
  const related = (service.related || []).map(getRef).filter(Boolean);
  const pkg = service.packages[tier];
  const maxRev = Math.max(...service.packages.map((p) => p.revisions));

  return (
    <>
      <section className="svc-head">
        <div className="field" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
        </div>
      </section>

      <div className="wrap svc-layout">
        <div className="svc-main">
          <header className="svc-intro">
            <Link to={category.path} className="tag"><category.icon size={18} aria-hidden="true" /> {category.title}</Link>
            <h1 className="h1">{service.title}</h1>
            <p className="lead">{service.intro}</p>
            <div className="facts">
              <span><Tag size={17} aria-hidden="true" /> From <b>{format(service.from, service.packages[0].pkr)}</b></span>
              <span><Clock size={17} aria-hidden="true" /> Delivery from <b>{service.fastest} days</b></span>
              <span><RefreshCw size={17} aria-hidden="true" /> Up to <b>{maxRev} revisions</b></span>
              <span><LifeBuoy size={17} aria-hidden="true" /> Support included</span>
            </div>
          </header>

          <Img src={service.image} alt={`${service.title}: ${service.short}`} className="svc-hero-img" eager />

          <section className="sblock prose" aria-labelledby="about-svc">
            <h2 id="about-svc">About this service</h2>
            {service.description.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
          </section>

          <section className="sblock" aria-labelledby="included">
            <h2 id="included">What's included</h2>
            <ul className="inc-grid">
              {service.included.map((it) => (
                <li key={it}><Check size={18} aria-hidden="true" /> {it}</li>
              ))}
            </ul>
          </section>

          <section className="sblock" aria-labelledby="deliverables">
            <h2 id="deliverables">What you receive</h2>
            <ul className="deliv">
              {service.deliverables.map((d) => (
                <li key={d}><FileCheck2 size={18} aria-hidden="true" /> {d}</li>
              ))}
            </ul>
          </section>

          <section className="sblock" id="packages" aria-labelledby="compare">
            <h2 id="compare">Compare packages</h2>
            <p className="sub-lead">Starting prices for the scope listed. Pick a package and we confirm the details with you before work begins.</p>
            <CompareTable service={service} onChoose={setTier} />
          </section>

          {service.addons?.length > 0 && (
            <section className="sblock" aria-labelledby="addons">
              <h2 id="addons">Add-ons</h2>
              <p className="sub-lead">Optional extras you can add to any package.</p>
              <Addons addons={service.addons} />
            </section>
          )}

          <section className="sblock" aria-labelledby="needs">
            <h2 id="needs">What we need from you</h2>
            <p className="sub-lead">Have these ready and we can start straight away.</p>
            <ol className="req">
              {service.requirements.map((r) => <li key={r}>{r}</li>)}
            </ol>
          </section>

          <section className="sblock" aria-labelledby="faqs">
            <h2 id="faqs">Frequently asked questions</h2>
            <Faq items={service.faqs} />
          </section>
        </div>

        <aside className="svc-aside" aria-label="Packages and pricing">
          <PricingPanel service={service} tier={tier} setTier={setTier} />
          <AsideHelp />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 96 }}>
          <div className="wrap">
            <div className="sec-row">
              <div className="sec-head">
                <h2 className="h2">Related services</h2>
              </div>
              <Link to={category.path} className="btn btn-secondary">All {category.title} services</Link>
            </div>
            <div className="svc-grid">
              {related.map((s) => (
                <ServiceCard key={s.key} service={s} note={s.categoryTitle} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={`Ready to start your ${service.title.toLowerCase()} project?`}
        to={quoteLink(service, pkg.name)}
        label={`Start with ${pkg.name}`}
      />

      <div className="mbar glass" role="region" aria-label="Selected package">
        <div>
          <small>{pkg.name}, {pkg.delivery} days</small>
          <strong>{format(pkg.usd, pkg.pkr)}</strong>
        </div>
        <Link to={quoteLink(service, pkg.name)} className="btn btn-primary">Continue</Link>
      </div>
    </>
  );
}
