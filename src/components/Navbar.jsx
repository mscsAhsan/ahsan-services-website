import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { BRAND } from "../config";
import { categories, services } from "../data";
import Magnetic from "./Magnetic";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setDropOpen(false); }, [pathname]);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="logo" data-cursor>
          <img src="/logo.svg" alt="QuantAI logo" className="logo-img" />
          <span className="logo-name">{BRAND.name}</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            {({ isActive }) => (<>Home{isActive && <motion.span layoutId="nav-underline" className="nav-underline" />}</>)}
          </NavLink>

          <div
            className={`nav-drop ${dropOpen ? "open" : ""}`}
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <NavLink
              to="/services"
              end
              className={({ isActive }) => `nav-link nav-drop-btn ${isActive ? "active" : ""}`}
              onClick={() => setDropOpen(false)}
              aria-haspopup="true"
              aria-expanded={dropOpen}
            >
              {({ isActive }) => (<>Services <ChevronDown size={15} className="nav-chev" />{isActive && <motion.span layoutId="nav-underline" className="nav-underline" />}</>)}
            </NavLink>
            <div className="nav-drop-panel" role="menu">
              <Link to="/services" className="nav-drop-all">All services <ArrowUpRight size={15} /></Link>
              {categories.map((c) => (
                <div key={c.id} className="nav-drop-col">
                  <Link to={`/services/${c.slug}`} className="nav-drop-cat">{c.title}</Link>
                  {c.services.map((id) => {
                    const s = services.find((x) => x.id === id);
                    return s ? <Link key={s.id} to={`/services/${s.slug}`} className="nav-drop-sub">{s.title}</Link> : null;
                  })}
                </div>
              ))}
            </div>
          </div>

          {links.filter((l) => l.to !== "/").map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              {({ isActive }) => (<>{l.label}{isActive && <motion.span layoutId="nav-underline" className="nav-underline" />}</>)}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          <Link to="/admin" className="btn btn-ghost sm" data-cursor>Admin</Link>
          <Magnetic>
            <Link to="/contact" className="btn btn-primary sm">
              Get a quote <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
        </div>

        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <Link to="/" className="mm-link">Home</Link>
            </motion.div>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 }}>
              <Link to="/services" className="mm-link">Services</Link>
            </motion.div>
            {categories.map((c, ci) => (
              <motion.div key={c.id} className="mm-cat-group" initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * (ci + 2) }}>
                <Link to={`/services/${c.slug}`} className="mm-cat">{c.title}</Link>
                {c.services.map((id) => {
                  const s = services.find((x) => x.id === id);
                  return s ? <Link key={s.id} to={`/services/${s.slug}`} className="mm-sub">{s.title}</Link> : null;
                })}
              </motion.div>
            ))}
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * (categories.length + 2) }}>
              <Link to="/about" className="mm-link">About</Link>
            </motion.div>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * (categories.length + 3) }}>
              <Link to="/contact" className="mm-link">Contact</Link>
            </motion.div>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * (categories.length + 4) }}>
              <Link to="/admin" className="mm-link">Admin</Link>
            </motion.div>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * (categories.length + 5) }}>
              <Link to="/contact" className="btn btn-primary block" style={{ marginTop: 8 }}>Get a quote</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
