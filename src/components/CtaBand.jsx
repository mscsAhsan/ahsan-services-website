import { Link } from "react-router-dom";
import { BRAND } from "../config";

export default function CtaBand({
  title = "Tell us what you want to build",
  text = "Tell us about your idea and we will reply within 24 hours with a plan and a free quote.",
  to = "/contact",
  label = "Get a free quote",
}) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta">
          <div className="field" aria-hidden="true" />
          <div>
            <h2 className="h2">{title}</h2>
            <p className="lead">{text}</p>
          </div>
          <div className="cta-side">
            <Link to={to} className="btn btn-primary lg">{label}</Link>
            <a className="link" href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer">
              Message us on WhatsApp
            </a>
            <small>{BRAND.email}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
