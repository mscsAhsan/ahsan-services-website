import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Home / Services / Category / Service - every crumb is a working link except the current page.
export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it.label} className="crumb">
          {i > 0 && <ChevronRight size={14} />}
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span className="crumb-now">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
