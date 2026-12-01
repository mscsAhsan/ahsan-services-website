import { Link } from "react-router-dom";
import { useCurrency } from "../lib/currency";
import Img from "./Img";

// Main category card (home page, related categories).
export function CategoryCard({ category, headingLevel: H = "h3" }) {
  const { format } = useCurrency();
  return (
    <article className="cat-card">
      <div className="media">
        <Img src={category.image} alt={`${category.title} services at QuantAI`} />
      </div>
      <div className="body">
        <H>
          <Link to={category.path}>{category.title}</Link>
        </H>
        <p>{category.tag}</p>
        <ul>
          {category.all.slice(0, 3).map((s) => (
            <li key={s.key}>{s.title}</li>
          ))}
        </ul>
        <div className="cat-foot">
          {category.from != null && (
            <span className="from">
              From <b>{format(category.from)}</b>
            </span>
          )}
          <span className="more" aria-hidden="true">
            {category.all.length} services
          </span>
        </div>
      </div>
    </article>
  );
}

// Sub-service card (category pages, related services).
export function ServiceCard({ service, note, headingLevel: H = "h3" }) {
  const { format } = useCurrency();
  return (
    <article className="svc-card">
      <div className="media">
        <Img src={service.image} alt={`${service.title}: ${service.short}`} />
      </div>
      <div className="body">
        {note && <p className="note">{note}</p>}
        <H>
          <Link to={service.path}>{service.title}</Link>
        </H>
        <p>{service.short}</p>
        <div className="cat-foot">
          <span className="from">
            From <b>{format(service.from, service.packages[0].pkr)}</b>
          </span>
          <span className="days">{service.fastest}-day delivery</span>
        </div>
      </div>
    </article>
  );
}
