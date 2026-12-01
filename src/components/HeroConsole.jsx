import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, RefreshCw, LifeBuoy, Sparkles } from "lucide-react";
import { categories, getRef } from "../lib/catalog";
import { useCurrency } from "../lib/currency";

const FEATURED = "websites/wordpress-websites";

// The hero's layered glass "console": real categories, a real package and Aria, built from site data.
export default function HeroConsole() {
  const { format } = useCurrency();
  const reduce = useReducedMotion();
  const sub = getRef(FEATURED) || categories[0].subs[0];
  const tierIndex = Math.max(0, sub.packages.findIndex((p) => p.popular));
  const pkg = sub.packages[tierIndex];

  const enter = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className="console">
      <motion.div className="cpanel cp-cats glass" {...enter(0)}>
        <h2>What we build</h2>
        <ul>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={c.path} className={c.slug === sub.categorySlug ? "on" : undefined}>
                <span className="cp-ico" aria-hidden="true"><c.icon size={16} strokeWidth={2} /></span>
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div className="cpanel cp-pkg glass" {...enter(1)}>
        <div className="cp-label">
          <span>{sub.categoryTitle}</span>
        </div>
        <h3>{sub.title}</h3>
        <div className="cp-tier" aria-hidden="true">
          {sub.packages.map((p, i) => (
            <span key={p.name} className={i === tierIndex ? "on" : undefined}>{p.name}</span>
          ))}
        </div>
        <div className="cp-price">
          <strong>{format(pkg.usd, pkg.pkr)}</strong>
          <span className="muted">{pkg.name} package</span>
        </div>
        <ul className="cp-meta">
          <li><Clock size={15} aria-hidden="true" /> {pkg.delivery}-day delivery</li>
          <li><RefreshCw size={15} aria-hidden="true" /> {pkg.revisions} revisions</li>
          <li><LifeBuoy size={15} aria-hidden="true" /> Support after launch</li>
        </ul>
        <Link to={sub.path} className="btn btn-primary sm block">See all packages</Link>
      </motion.div>

      <motion.div className="cpanel cp-chat glass" {...enter(2)}>
        <div className="cp-chat-head">
          <span className="cp-av" aria-hidden="true"><Sparkles size={15} /></span>
          <span><strong>Aria</strong>, AI assistant</span>
        </div>
        <p className="cp-bubble me">I need a website for my clinic.</p>
        <p className="cp-bubble bot">Happy to help. Tell me what pages you need and I will point you to the right package.</p>
      </motion.div>
    </div>
  );
}
