import { process } from "../data";

export default function ProcessSteps({ headingLevel: H = "h3" }) {
  return (
    <ol className="steps">
      {process.map((p) => (
        <li key={p.n} className="step">
          <span className="step-n" aria-hidden="true">{Number(p.n)}</span>
          <H>{p.t}</H>
          <p>{p.d}</p>
        </li>
      ))}
    </ol>
  );
}
