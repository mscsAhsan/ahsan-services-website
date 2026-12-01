import { Zap, Shield, Layers, HeartHandshake } from "lucide-react";
import { stats } from "../data";
import { siteImage } from "../lib/catalog";
import { useSeo } from "../lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";
import SectionHead from "../components/SectionHead";
import ProcessSteps from "../components/ProcessSteps";
import CtaBand from "../components/CtaBand";
import Counter from "../components/Counter";
import Img from "../components/Img";

const values = [
  { icon: Layers, t: "Engineering-first", d: "Clean, scalable code and modern architecture built to last." },
  { icon: Zap, t: "AI built in", d: "Practical machine learning and automation, not buzzwords." },
  { icon: Shield, t: "Design that converts", d: "Premium visuals tuned for engagement and results." },
  { icon: HeartHandshake, t: "Transparent process", d: "Clear timelines, regular updates and honest pricing." },
];

export default function About() {
  useSeo({
    title: "About us",
    description: "QuantAI builds modern websites, web apps and AI-powered tools for small businesses in the US and Europe, from Lahore, Pakistan.",
  });

  return (
    <>
      <section className="page-hero">
        <div className="field" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs items={[{ to: "/", label: "Home" }, { to: "/about", label: "About" }]} />
          <div className="about-grid">
            <div className="about-text">
              <h1 className="h1">Who we are</h1>
              <p className="lead">
                QuantAI builds intelligent digital experiences - modern websites, web apps and AI-powered tools for small businesses in the US and Europe. Every project starts with a free quote and honest pricing.
              </p>
              <p>
                The stack is Python, PyTorch and TensorFlow for the AI side, and React, Next.js, Node.js, Flask and FastAPI for the web side, with PostgreSQL underneath. Every project follows the same approach: a working version first, then test, measure and improve.
              </p>
            </div>
            <Img src={siteImage("about", "/images/about.jpg")} alt="QuantAI studio workspace" className="about-img" eager />
          </div>
        </div>
      </section>

      <section className="section tight">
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

      <section className="section tint">
        <div className="wrap">
          <SectionHead title="Why clients choose us" />
          <div className="vals">
            {values.map((v) => (
              <div key={v.t} className="val">
                <span className="val-ico" aria-hidden="true"><v.icon size={22} /></span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="How we work" />
          <ProcessSteps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
