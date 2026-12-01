import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { BRAND } from "../config";
import { categories, getCategory, getSub } from "../lib/catalog";
import { useSeo } from "../lib/seo";
import Breadcrumbs from "../components/Breadcrumbs";

const API = import.meta.env.VITE_API_BASE || "";
const OTHER = "Something else";

// ?service=<category>&sub=<service>&package=<Basic|Standard|Premium> pre-fills the form.
function initialForm(params) {
  const cat = getCategory(params.get("service"));
  const sub = cat ? getSub(cat.slug, params.get("sub")) : null;
  const pkgName = params.get("package");
  const pkg = sub?.packages.find((p) => p.name === pkgName);
  const service = sub ? sub.title : cat ? cat.title : categories[0].title;
  const message = pkg
    ? `Hi, I'm interested in the ${pkg.name} package (${pkg.headline}) for ${sub.title}.\n\nAbout my project: `
    : "";
  return { name: "", email: "", service, message };
}

export default function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => initialForm(params));
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [err, setErr] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useSeo({
    title: "Contact",
    description: "Tell us about your project and we will reply within 24 hours with a plan and a free quote.",
  });

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    setErr("");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("sent");
    } catch (e2) {
      setErr(e2.message === "Failed to fetch" ? "Could not reach the server. Check your connection and try again, or message us on WhatsApp." : e2.message);
      setStatus("error");
    }
  }

  const info = [
    { icon: Mail, t: "General enquiries", v: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: Mail, t: "Sales", v: BRAND.salesEmail, href: `mailto:${BRAND.salesEmail}` },
    { icon: Phone, t: "Phone / WhatsApp", v: BRAND.whatsappDisplay, href: `https://wa.me/${BRAND.whatsapp}` },
    { icon: MapPin, t: "Location", v: BRAND.location },
  ];

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 40 }}>
        <div className="field" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs items={[{ to: "/", label: "Home" }, { to: "/contact", label: "Contact" }]} />
          <h1 className="h1">Let's talk about your project</h1>
          <p className="lead" style={{ marginTop: 18 }}>Tell us about your idea and we will reply within 24 hours with a plan and a free quote.</p>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 16 }}>
        <div className="wrap contact-grid">
          <div className="contact-info">
            {info.map((c) => (
              <div key={c.t} className="info-card">
                <span className="info-ico" aria-hidden="true"><c.icon size={20} /></span>
                <div>
                  <small>{c.t}</small>
                  {c.href ? <a href={c.href} target="_blank" rel="noreferrer">{c.v}</a> : <span>{c.v}</span>}
                </div>
              </div>
            ))}
            <div className="contact-note">
              <strong>What happens next</strong>
              We read every message, reply within 24 hours, and agree scope and price with you before any work begins.
            </div>
          </div>

          <div className="form-wrap glass">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div key="ok" className="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status">
                  <CheckCircle2 size={64} aria-hidden="true" />
                  <h2 className="h3">Message sent</h2>
                  <p className="muted">Thanks {form.name.split(" ")[0]}, we will get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" className="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="form-row">
                    <label>Your name<input required value={form.name} onChange={set("name")} placeholder="Your name" maxLength={100} autoComplete="name" /></label>
                    <label>Email<input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" maxLength={150} autoComplete="email" /></label>
                  </div>
                  <label>Service
                    <select value={form.service} onChange={set("service")}>
                      {categories.map((c) => (
                        <optgroup key={c.slug} label={c.title}>
                          <option value={c.title}>{c.title} (not sure yet)</option>
                          {c.subs.map((s) => <option key={s.key} value={s.title}>{s.title}</option>)}
                        </optgroup>
                      ))}
                      <option value={OTHER}>{OTHER}</option>
                    </select>
                  </label>
                  <label>Message<textarea required rows={6} value={form.message} onChange={set("message")} placeholder="Tell us about your project..." maxLength={3000} /></label>
                  {status === "error" && <div className="form-err" role="alert">{err}</div>}
                  <button className="btn btn-primary lg block" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : <>Send message <Send size={17} aria-hidden="true" /></>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
