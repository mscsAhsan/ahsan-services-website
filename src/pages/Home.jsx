import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { BRAND } from "../config";
import { stats, packages, marqueeItems } from "../data";
import { categories, allSubs } from "../lib/catalog";
import { useSeo } from "../lib/seo";
import SectionHead from "../components/SectionHead";
import HeroConsole from "../components/HeroConsole";
import { CategoryCard } from "../components/Cards";
import ProcessSteps from "../components/ProcessSteps";
import CtaBand from "../components/CtaBand";
import Counter from "../components/Counter";

export default function Home() {
  useSeo({
    title: null,
    description:
      "QuantAI builds intelligent digital experiences - modern websites, web apps and AI-powered tools for small businesses in the US and Europe. Every project starts with a free quote and honest pricing.",
  });

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="field" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="pill-live"><i className="online" aria-hidden="true" /> Available for new projects</p>
            <h1 className="display">{BRAND.tagline}</h1>
            <p className="lead">
              AI-powered web apps, intelligent systems and machine learning, built end to end. Every project starts with a free quote and honest pricing.
            </p>
            <div className="hero-btns">
              <Link to="/contact" className="btn btn-primary lg">Start a project</Link>
              <Link to="/services" className="btn btn-secondary lg">Explore services</Link>
            </div>
            <div className="hero-facts">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <strong>{s.to}{s.suffix}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <HeroConsole />
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section tint">
        <div className="wrap">
          <div className="sec-row">
            <SectionHead
              title="Our services"
              sub={`Eight core areas and ${allSubs.length} fixed-scope services with clear packages. Mix and match to fit your goals.`}
            />
            <Link to="/services" className="btn btn-secondary">See all services</Link>
          </div>
          <div className="cat-grid">
            {categories.map((c) => <CategoryCard key={c.slug} category={c} />)}
          </div>
          <div className="tools" style={{ marginTop: 40 }}>
            <span className="tools-label">Built with</span>
            {marqueeItems.map((m) => <span key={m} className="chip">{m}</span>)}
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="section">
        <div className="wrap">
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat-num"><Counter to={s.to} suffix={s.suffix} /></div>
                <div className="muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="section">
        <div className="wrap">
          <SectionHead title="Our process" sub="Four steps, with regular updates the whole way through." />
          <ProcessSteps />
        </div>
      </section>

      {/* ---------- PACKAGES ---------- */}
      <section className="section tint">
        <div className="wrap">
          <SectionHead
            title="Packages"
            sub="Three tiers. Final pricing depends on your scope, so tell us your idea for a free quote."
          />
          <div className="pk-grid">
            {packages.map((p) => (
              <div key={p.name} className={`pk ${p.hot ? "hot" : ""}`}>
                {p.hot && <span className="badge-pop">Most popular</span>}
                <h3>{p.name}</h3>
                <div className="pk-price">Custom quote</div>
                <ul className="checks">
                  {p.feats.map((f) => <li key={f}><Check size={17} aria-hidden="true" /> {f}</li>)}
                </ul>
                <Link to="/contact" className={`btn ${p.hot ? "btn-primary" : "btn-secondary"} block`}>Request a quote</Link>
              </div>
            ))}
          </div>
          <p className="pk-note">
            Want a fixed price? Every service page lists Basic, Standard and Premium packages with prices and delivery times.{" "}
            <Link to="/services" className="link">Browse services</Link>
          </p>
        </div>
      </section>

      <CtaBand title="Let's build something remarkable together" />
    </>
  );
}
