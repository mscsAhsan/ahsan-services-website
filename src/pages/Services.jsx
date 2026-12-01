import { Link } from "react-router-dom";
import { categories, allSubs } from "../lib/catalog";
import { useCurrency } from "../lib/currency";
import { useSeo, breadcrumbLd } from "../lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";
import SectionHead from "../components/SectionHead";
import CurrencyToggle from "../components/CurrencyToggle";
import CtaBand from "../components/CtaBand";
import Img from "../components/Img";

const crumbs = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
];

export default function Services() {
  const { format } = useCurrency();
  useSeo({
    title: "Services",
    description: `Websites, web apps, AI chatbots, AI agents, machine learning and automation. ${allSubs.length} services with clear packages, prices and delivery times.`,
    jsonLd: breadcrumbLd(crumbs),
  });

  return (
    <>
      <section className="page-hero">
        <div className="field" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1">Everything we offer</h1>
          <p className="lead" style={{ marginTop: 18 }}>
            From AI-powered products to chatbots and automation, here is what is included in each service. Pick a category to see every service in it, with packages, prices and delivery times.
          </p>
          <nav className="jump" aria-label="Service categories">
            {categories.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="chip">{c.title}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <CurrencyToggle />
          </div>
          <div className="cat-list">
            {categories.map((c, i) => (
              <article key={c.slug} id={c.slug} className="cat-row">
                <div className="media">
                  <Img src={c.image} alt={`${c.title}: ${c.tag}`} eager={i === 0} />
                </div>
                <div className="info">
                  <p className="tag"><c.icon size={18} aria-hidden="true" /> {c.tag}</p>
                  <h2 className="h2">{c.title}</h2>
                  <p className="desc">{c.desc}</p>
                  <h3 className="offer-title">Key offerings</h3>
                  <ul className="offer-list">
                    {c.all.map((s) => (
                      <li key={s.key}>
                        <Link to={s.path}>
                          {s.title}
                          <span>from {format(s.from, s.packages[0].pkr)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="row-foot">
                    <div className="chips-row">
                      {c.tools.slice(0, 5).map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                    <Link to={c.path} className="btn btn-primary">Explore {c.title}</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <SectionHead title="How pricing works" />
          <div className="how-grid">
            <div className="how">
              <h3>Fixed packages</h3>
              <p>Every service has Basic, Standard and Premium packages with a starting price, delivery time and number of revisions, so you know what you get before you ask.</p>
            </div>
            <div className="how">
              <h3>Custom quotes</h3>
              <p>Bigger or unusual projects get a free quote. Tell us your idea and we reply within 24 hours with a plan and an honest price.</p>
            </div>
            <div className="how">
              <h3>Third-party costs</h3>
              <p>Hosting, domains, app subscriptions and AI usage are billed by the provider and paid by you directly. We tell you what to expect up front.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Describe the problem you want solved. We will suggest the right service and package, and give you a free quote." />
    </>
  );
}
