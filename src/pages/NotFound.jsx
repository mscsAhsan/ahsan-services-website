import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  useSeo({ title: "Page not found" });
  return (
    <div className="container page-top notfound">
      <div className="nf-num" aria-hidden="true">404</div>
      <h1 className="h2">This page got lost in the network</h1>
      <p className="muted">The link may be old, or the page has moved.</p>
      <div className="hero-btns" style={{ justifyContent: "center" }}>
        <Link to="/" className="btn btn-primary">Back home</Link>
        <Link to="/services" className="btn btn-secondary">Browse services</Link>
      </div>
    </div>
  );
}
