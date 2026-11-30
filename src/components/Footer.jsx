import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { BRAND } from "../config";
import { categories, services } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Link to="/" className="logo">
            <img src="/logo.svg" alt="QuantAI logo" className="logo-img" />
            <span className="logo-name">{BRAND.name}</span>
          </Link>
          <p className="foot-about">{BRAND.tagline}. Modern websites, web apps and AI-powered tools for small businesses.</p>
        </div>
        <div>
          <h4>Services</h4>
          {services.map((s) => <Link key={s.id} to={`/services/${s.slug}`} className="foot-svc"><img src={s.image} alt={`${s.title} thumbnail`} loading="lazy" />{s.title}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          {categories.map((c) => <Link key={c.id} to={`/services/${c.slug}`}>{c.title}</Link>)}
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${BRAND.email}`}><Mail size={14} /> {BRAND.email}</a>
          <a href={`mailto:${BRAND.salesEmail}`}><Mail size={14} /> {BRAND.salesEmail}</a>
          <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer"><Phone size={14} /> {BRAND.whatsappDisplay}</a>
          <span><MapPin size={14} /> {BRAND.location}</span>
        </div>
      </div>
      <div className="container foot-bottom">
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span className="foot-bottom-links"><Link to="/admin">Admin</Link><span>{BRAND.site}</span></span>
      </div>
    </footer>
  );
}
