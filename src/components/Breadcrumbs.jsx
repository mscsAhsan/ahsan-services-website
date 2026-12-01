import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.to} style={{ display: "contents" }}>
              {last ? <span aria-current="page">{it.label}</span> : <Link to={it.to}>{it.label}</Link>}
              {!last && <ChevronRight size={14} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
