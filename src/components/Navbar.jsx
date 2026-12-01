import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { BRAND } from "../config";
import { categories } from "../lib/catalog";

const navClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [svcOpen, setSvcOpen] = useState(true);
  const [openCat, setOpenCat] = useState(null);
  const { pathname } = useLocation();
  const closeTimer = useRef();
  const caretRef = useRef(null);
  const megaRef = useRef(null);
  const focusMega = useRef(false);
  const closeBtn = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMega(false);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (mega) {
        setMega(false);
        caretRef.current?.focus();
      }
      if (drawer) {
        setDrawer(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega, drawer]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    if (mega && focusMega.current) {
      megaRef.current?.querySelector("a")?.focus();
      focusMega.current = false;
    }
  }, [mega]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };
  const toggleMega = () => {
    clearTimeout(closeTimer.current);
    focusMega.current = !mega;
    setMega((m) => !m);
  };

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={`nav ${scrolled ? "scrolled" : ""} ${mega ? "open" : ""}`} onMouseLeave={closeMegaSoon}>
        <div className="wrap">
          <div className="nav-bar glass">
            <Link to="/" className="logo" aria-label={`${BRAND.name} home`}>
              <img src="/logo.svg" alt="" className="logo-img" width="36" height="36" />
              <span className="logo-name">{BRAND.name}</span>
            </Link>

            <nav className="nav-links" aria-label="Main">
              <NavLink to="/" end className={navClass} onMouseEnter={() => setMega(false)}>Home</NavLink>
              <div className="nav-svc" onMouseEnter={openMega}>
                <NavLink to="/services" className={navClass}>Services</NavLink>
                <button
                  ref={caretRef}
                  type="button"
                  className="nav-caret"
                  aria-expanded={mega}
                  aria-controls="mega-menu"
                  aria-label="Show all services"
                  onClick={toggleMega}
                >
                  <ChevronDown size={16} />
                </button>
              </div>
              <NavLink to="/about" className={navClass} onMouseEnter={() => setMega(false)}>About</NavLink>
              <NavLink to="/contact" className={navClass} onMouseEnter={() => setMega(false)}>Contact</NavLink>
            </nav>

            <div className="nav-cta">
              <Link to="/contact" className="btn btn-primary sm">Get a quote</Link>
            </div>

            <button ref={burgerRef} type="button" className="burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
              <Menu size={22} />
            </button>
          </div>

          <AnimatePresence>
            {mega && (
              <motion.div
                ref={megaRef}
                id="mega-menu"
                className="mega glass"
                onMouseEnter={openMega}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <div className="mega-grid">
                  {categories.map((c) => (
                    <div className="mega-col" key={c.slug}>
                      <h3>
                        <Link to={c.path}>
                          <c.icon size={18} aria-hidden="true" />
                          {c.title}
                        </Link>
                      </h3>
                      <ul>
                        {c.all.map((s) => (
                          <li key={s.key}>
                            <Link to={s.path}>{s.title}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mega-foot">
                  <Link to="/services" className="link">See all services</Link>
                  <span className="muted">
                    Not sure what you need? <Link to="/contact" className="link">Get a free quote</Link>
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              className="drawer-scrim"
              onClick={() => setDrawer(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="drawer-head">
                <Link to="/" className="logo">
                  <img src="/logo.svg" alt="" className="logo-img" width="36" height="36" />
                  <span className="logo-name">{BRAND.name}</span>
                </Link>
                <button ref={closeBtn} type="button" className="burger" style={{ display: "grid", margin: 0 }} aria-label="Close menu" onClick={() => setDrawer(false)}>
                  <X size={22} />
                </button>
              </div>

              <nav className="drawer-body" aria-label="Mobile">
                <Link className="dr-link" to="/">Home</Link>
                <button type="button" className="dr-link" aria-expanded={svcOpen} onClick={() => setSvcOpen((o) => !o)}>
                  Services <ChevronDown size={18} />
                </button>
                {svcOpen && (
                  <div className="dr-sub">
                    {categories.map((c) => (
                      <div className="dr-cat" key={c.slug}>
                        <button
                          type="button"
                          className="dr-cat-btn"
                          aria-expanded={openCat === c.slug}
                          onClick={() => setOpenCat((o) => (o === c.slug ? null : c.slug))}
                        >
                          <c.icon size={18} aria-hidden="true" />
                          {c.title}
                          <ChevronDown size={16} className="chev" aria-hidden="true" />
                        </button>
                        {openCat === c.slug && (
                          <ul>
                            <li><Link className="all" to={c.path}>{c.title} overview</Link></li>
                            {c.all.map((s) => (
                              <li key={s.key}><Link to={s.path}>{s.title}</Link></li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                    <div className="dr-cat">
                      <Link className="dr-cat-btn" to="/services" style={{ color: "var(--violet)" }}>See all services</Link>
                    </div>
                  </div>
                )}
                <Link className="dr-link" to="/about">About</Link>
                <Link className="dr-link" to="/contact">Contact</Link>
              </nav>

              <div className="drawer-foot">
                <Link to="/contact" className="btn btn-primary block">Get a quote</Link>
                <small>
                  <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {BRAND.whatsappDisplay}</a>
                  <Link to="/admin">Admin</Link>
                </small>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
