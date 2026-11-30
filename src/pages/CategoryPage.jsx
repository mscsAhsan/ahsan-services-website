import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categories, services, process } from "../data";
import SectionHead from "../components/SectionHead";
import Breadcrumbs from "../components/Breadcrumbs";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import AnimatedIcon from "../components/AnimatedIcon";
import Magnetic from "../components/Magnetic";
import NotFound from "./NotFound";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return <NotFound />;
  const subs = category.services.map((id) => services.find((s) => s.id === id)).filter(Boolean);
  const others = categories.filter((c) => c.slug !== slug);

  return (
    <div className="container page-top">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: category.title }]} />

      <SectionHead kicker={category.tag} title={category.title} sub={category.desc} />

      <Reveal>
        <img src={category.image} alt={`${category.title} - realistic photo`} loading="lazy" className="detail-hero-img" />
      </Reveal>

      {/* ---------- INTRO ---------- */}
      <Reveal className="about-text">
        <p className="lead">{category.long}</p>
      </Reveal>

      {/* ---------- WHAT IS INCLUDED ---------- */}
      <section className="section">
        <SectionHead kicker="Why this category" title="What you get" />
        <div className="grid-3">
          {category.benefits.map((b, i) => (
            <Reveal key={b} delay={0.08 * (i % 3)}>
              <TiltCard className="val">
                <div className="step-n" style={{ fontSize: "1.4rem" }}>{String(i + 1).padStart(2, "0")}</div>
                <p style={{ marginTop: 8 }}>{b}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SUBCATEGORIES ---------- */}
      <section className="section">
        <SectionHead kicker="Inside this category" title="Services in this category" sub="Pick one to see details, packages and what we need from you." />
        <div className="grid-3">
          {subs.map((s, i) => (
            <Reveal key={s.id} delay={0.08 * (i % 3)}>
              <TiltCard className="svc-card">
                <div className="svc-card-img">
                  <img src={s.image} alt={`${s.title} - realistic photo`} loading="lazy" />
                </div>
                <div className="svc-top">
                  <AnimatedIcon icon={s.icon} delay={i * 0.25} />
                  <span className="svc-num">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p className="muted">{s.tag}</p>
                <ul className="dots">
                  {s.items.slice(0, 3).map((it) => <li key={it}>{it}</li>)}
                </ul>
                <Link to={`/services/${s.slug}`} className="more">Learn more <ArrowUpRight size={16} /></Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="section">
        <SectionHead kicker="How we work" title="How it works" />
        <div className="steps">
          {process.map((p, i) => (
            <Reveal key={p.n} delay={0.15 * i}>
              <TiltCard className="step">
                <div className="step-n">{p.n}</div>
                <h4>{p.t}</h4>
                <p className="muted">{p.d}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- FAQS ---------- */}
      <section className="section">
        <SectionHead kicker="Good to know" title="Frequently asked questions" />
        {category.faqs.map((f, i) => (
          <Reveal key={f.q} delay={0.06 * i}>
            <h4>{f.q}</h4>
            <p className="muted">{f.a}</p>
          </Reveal>
        ))}
      </section>

      {/* ---------- OTHER CATEGORIES ---------- */}
      <section className="section">
        <SectionHead kicker="Keep exploring" title="Other categories" />
        <div className="grid-3">
          {others.map((c, i) => (
            <Reveal key={c.id} delay={0.08 * i}>
              <TiltCard className="svc-card">
                <div className="svc-card-img">
                  <img src={c.image} alt={`${c.title} - realistic photo`} loading="lazy" />
                </div>
                <h3>{c.title}</h3>
                <p className="muted">{c.tag}</p>
                <Link to={`/services/${c.slug}`} className="more">Explore category <ArrowUpRight size={16} /></Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <Reveal className="center-cta">
        <Magnetic><Link to="/contact" className="btn btn-primary">Request a free quote <ArrowRight size={18} /></Link></Magnetic>
      </Reveal>
    </div>
  );
}
