import { Plus } from "lucide-react";

// Native <details> accordion: keyboard and screen-reader friendly without extra JS.
export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            {f.q}
            <Plus size={20} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
