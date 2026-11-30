import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { categories, services } from "../data";
import SectionHead from "../components/SectionHead";
import Breadcrumbs from "../components/Breadcrumbs";
import Reveal from "../components/Reveal";
import AnimatedIcon from "../components/AnimatedIcon";
import TiltCard from "../components/TiltCard";
import Magnetic from "../components/Magnetic";

export default function Services() {
  return (
    <div className="container page-top">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
      <SectionHead kicker="What we do" title="Services" sub="Three categories, eight services. Pick a category to explore, or browse everything below." />

      {/* ---------- CATEGORIES ---------- */}
      <div className="grid-3">
        {categories.map((c, i) => {
          const subs = c.services.map((id) => services.find((s) => s.id === id)).filter(Boolean);
          return (
            <Reveal key={c.id} delay={0.08 * i}>
              <TiltCard className="svc-card cat-card">
                <div className="svc-card-img cat-card-img">
                  <img src={c.image} alt={`${c.title} - realistic photo`} loading="lazy" />
                </div>
                <div className="kicker">{c.tag}</div>
                <h3>{c.title}</h3>
                <p className="muted">{c.desc}</p>
                <div className="inc-title">Includes</div>
                <ul className="dots">
                  {subs.map((s) => <li key={s.id}>{s.title}</li>)}
                </ul>
                <Link to={`/services/${c.slug}`} className="more">Explore category <ArrowUpRight size={16} /></Link>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      {/* ---------- ALL SERVICES ---------- */}
      <section className="section">
        <SectionHead kicker="In detail" title="Everything we offer" sub="From AI-powered products to chatbots and automation, here is what is included in each service." />
        <div className="svc-list">
          {services.map((s, i) => (
            <Reveal key={s.id} className={`svc-row ${i % 2 ? "flip" : ""}`}>
              <TiltCard className="svc-visual" max={8}>
                <img src={s.image} alt={`${s.title} - realistic photo`} loading="lazy" className="svc-img" />
                <div className="svc-img-shade" />
                <motion.div className="big-icon" animate={{ rotate: [0, 4, -4, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
                  <AnimatedIcon icon={s.icon} size={54} box={110} />
                </motion.div>
                <div className="big-num">{s.num}</div>
              </TiltCard>

              <div className="svc-info">
                <div className="kicker">{s.tag}</div>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.desc}</p>
                <div className="inc-title">What's included</div>
                <ul className="checks two">
                  {s.items.map((it) => <li key={it}><Check size={16} /> {it}</li>)}
                </ul>
                <div className="chips-row">
                  {s.tools.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <Link to={`/services/${s.slug}`} className="more">View details <ArrowUpRight size={16} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="center-cta">
        <Magnetic><Link to="/contact" className="btn btn-primary">Request a free quote <ArrowRight size={18} /></Link></Magnetic>
      </Reveal>
    </div>
  );
}
