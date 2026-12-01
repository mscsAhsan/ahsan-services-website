import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { BRAND } from "../config";
import { categories, getRef } from "../lib/catalog";

const POPULAR = [
  "websites/wordpress-websites",
  "websites/shopify-stores",
  "websites/landing-pages",
  "ai-chatbots-assistants/custom-trained-chatbots",
  "ai-agents-voice-agents/phone-call-handling",
  "ai-tools-automation/workflow-automation",
];

export default function Footer() {
  const popular = POPULAR.map(getRef).filter(Boolean);
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <Link to="/" className="logo">
            <img src="/logo.svg" alt="" className="logo-img" width="36" height="36" />
            <span className="logo-name">{BRAND.name}</span>
          </Link>
          <p className="foot-about">{BRAND.tagline}. Modern websites, web apps and AI-powered tools for small businesses.</p>
          <a href={`mailto:${BRAND.email}`}><Mail size={15} aria-hidden="true" /> {BRAND.email}</a>
          <a href={`mailto:${BRAND.salesEmail}`}><Mail size={15} aria-hidden="true" /> {BRAND.salesEmail}</a>
          <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer"><Phone size={15} aria-hidden="true" /> {BRAND.whatsappDisplay}</a>
          <span className="foot-line"><MapPin size={15} aria-hidden="true" /> {BRAND.location}</span>
        </div>
        <div>
          <h2>Services</h2>
          {categories.map((c) => <Link key={c.slug} to={c.path}>{c.title}</Link>)}
        </div>
        <div>
          <h2>Popular services</h2>
          {popular.map((s) => <Link key={s.key} to={s.path}>{s.title}</Link>)}
        </div>
        <div>
          <h2>Company</h2>
          <Link to="/about">About</Link>
          <Link to="/services">All services</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/contact">Get a free quote</Link>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span className="foot-bottom-links"><Link to="/admin">Admin</Link><span>{BRAND.site}</span></span>
      </div>
    </footer>
  );
}
