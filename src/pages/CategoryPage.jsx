import { Link, useParams } from "react-router-dom";
import { ChevronRight, Layers, Tag, LifeBuoy } from "lucide-react";
import { categories, getCategory, inSentence } from "../lib/catalog";
import { useCurrency } from "../lib/currency";
import { useSeo, breadcrumbLd } from "../lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";
import SectionHead from "../components/SectionHead";
import { ServiceCard } from "../components/Cards";
import Faq from "../components/Faq";
import ProcessSteps from "../components/ProcessSteps";
import CtaBand from "../components/CtaBand";
import Img from "../components/Img";
import NotFound from "./NotFound";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategory(slug);
  const { format } = useCurrency();

  const crumbs = category
    ? [
        { to: "/", label: "Home" },
        { to: "/services", label: "Services" },
        { to: category.path, label: category.title },
      ]
    : [];

  useSeo({
    title: category ? `${category.title}: packages and pricing` : "Page not found",
    description: category?.desc,
    jsonLd: category ? breadcrumbLd(crumbs) : null,
  });

  if (!category) return <NotFound />;
  const others = categories.filter((c) => c.slug !== slug);
  const name = inSentence(category.title);

  // Map each original "included" item to the page that covers it.
  const itemLinks = category.items.map((label, i) => ({ label, sub: category.all[i] }));

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="cat-hero">
        <div className="field" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <div className="cat-hero-grid">
            <div>
              <p className="tag"><category.icon size={18} aria-hidden="true" /> {category.tag}</p>
              <h1 className="h1">{category.title}</h1>
              <p className="lead">{category.desc}</p>
              <div className="facts">
                <span><Layers size={17} aria-hidden="true" /> <b>{category.all.length}</b> services</span>
                {category.from != null && (
                  <span><Tag size={17} aria-hidden="true" /> From <b>{format(category.from)}</b></span>
                )}
                <span><LifeBuoy size={17} aria-hidden="true" /> Support included</span>
              </div>
              <div className="hero-btns">
                <a href="#services" className="btn btn-primary lg">See services and prices</a>
                <Link to={`/contact?service=${category.slug}`} className="btn btn-secondary lg">Get a free quote</Link>
              </div>
            </div>
            <div className="frame glass">
              <Img src={category.image} alt={`${category.title}: ${category.tag}`} eager />
              <div className="frame-chip glass">
                <strong>Tools we use</strong>
                <div className="chips-row">
                  {category.tools.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- OVERVIEW ---------- */}
      <section className="section">
        <div className="wrap overview">
          <div className="prose">
            <h2 className="h2" style={{ marginBottom: 20 }}>Overview</h2>
            <p className="lead">{category.long}</p>
          </div>
          <aside className="inc-box" aria-labelledby="inc-title">
            <h3 id="inc-title">What's included</h3>
            <ul>
              {itemLinks.map(({ label, sub }) => (
                <li key={label}>
                  {sub ? (
                    <Link to={sub.path}>{label}<ChevronRight size={16} aria-hidden="true" /></Link>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section tint" id="services">
        <div className="wrap">
          <SectionHead
            title="Services and prices"
            sub="Each service has its own page with packages, prices, delivery times and what we need from you."
          />
          <div className="svc-grid">
            {category.all.map((s) => (
              <ServiceCard
                key={s.key}
                service={s}
                note={s.categorySlug !== category.slug ? `Also listed under ${s.categoryTitle}` : null}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BENEFITS ---------- */}
      {category.benefits?.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead title={`Why choose us for ${name}`} />
            <div className="benefits">
              {category.benefits.map((b) => (
                <div key={b.t} className="benefit">
                  <h3>{b.t}</h3>
                  <p>{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- PROCESS ---------- */}
      <section className="section">
        <div className="wrap">
          <SectionHead title="How it works" />
          <ProcessSteps />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section tint">
        <div className="wrap faq-wrap">
          <SectionHead title="Frequently asked questions" sub={`Questions we hear most about ${name}.`} />
          <Faq items={category.faqs} />
        </div>
      </section>

      {/* ---------- OTHER CATEGORIES ---------- */}
      <section className="section">
        <div className="wrap">
          <SectionHead title="Explore other services" />
          <div className="other-cats">
            {others.map((c) => (
              <Link key={c.slug} to={c.path} className="other-cat">
                <c.icon size={18} aria-hidden="true" /> {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Start your ${name} project`}
        to={`/contact?service=${category.slug}`}
      />
    </>
  );
}
